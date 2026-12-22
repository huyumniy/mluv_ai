import os
from pathlib import Path
from fastapi import HTTPException, status, Response, Request
from datetime import (
    datetime,
    timedelta,
    timezone,
)
import hmac
import hashlib
from src.config import settings
import jwt
from jwt import PyJWTError, ExpiredSignatureError
from dotenv import load_dotenv 
from pwdlib import PasswordHash
from uuid import uuid4
from redis import Redis
from authlib.integrations.starlette_client import OAuth


password_hasher = PasswordHash.recommended()
ENV_PATH = Path(__file__).resolve().parent.parent / ".env"
load_dotenv()

SECRET_KEY = os.environ["SECRET_KEY"]
JWT_ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 180
REFRESH_TOKEN_EXPIRE_DAYS = 30
PASSWORD_RESET_TOKEN_EXPIRE_MINUTES = 30
EMAIL_VERIFICATION_EXPIRE_HOURS = 24

oauth = OAuth()
oauth.register(
    name="google",
    client_id=os.environ['GOOGLE_CLIENT_ID'],
    client_secret=os.environ['GOOGLE_CLIENT_SECRET'],
    authorize_url="https://accounts.google.com/o/oauth2/auth",
    authorize_params={"scope": "openid email profile"},
    access_token_url="https://oauth2.googleapis.com/token",
    client_kwargs={"scope": "openid email profile"},
    server_metadata_url="https://accounts.google.com/.well-known/openid-configuration"
)



redis = Redis.from_url(
    os.environ["REDIS_URL"]
)

def get_password_fingerprint(password_hash: str | None) -> str:
    return hmac.new(
        SECRET_KEY.encode(),
        f"password-version:{password_hash or ''}".encode(),
        hashlib.sha256,
    ).hexdigest()


def set_refresh_cookie(
    response: Response,
    refresh_token: str,
    remember_me: bool = False
):

    response.delete_cookie(
        key="refresh_token",
        path="/",
    )

    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=not settings.debug,
        samesite="lax",
        path="/auth",
        max_age=(
            REFRESH_TOKEN_EXPIRE_DAYS * 86400
            if remember_me
            else None
        ),
    )

def get_client_ip(request) -> str:
    if request.client:
        return request.client.host

    return "unknown"


def is_refresh_token_revoked(
    jti: str,
) -> bool:
    return bool(redis.exists(f"auth:refresh:{jti}"))


def revoke_existing_refresh_tokens(
    request: Request,
) -> None:
    for header in request.headers.getlist("cookie"):
        for item in header.split(";"):
            name, _, token = item.strip().partition("=")

            if name != "refresh_token" or not token:
                continue

            try:
                payload = verify_refresh_token(
                    token.strip('"')
                )
            except HTTPException as error:
                if error.status_code != 401:
                    raise

                continue

            revoke_refresh_token(payload)


def revoke_refresh_token(
    payload: dict,
):
    jti = payload["jti"]
    exp = payload["exp"]

    now = int(datetime.now(timezone.utc).timestamp())

    ttl = exp - now

    if ttl <= 0:
        return False

    result = redis.set(
        f"auth:refresh:{jti}",
        "revoked",
        ex=ttl,
        nx=True,
    )

    return bool(result)


def verify_password(plain_password, hashed_password):
    return password_hasher.verify(plain_password, hashed_password)


def get_password_hash(password):
    return password_hasher.hash(password)


def create_access_token(data: dict, expires_delta: timedelta | None = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta
    else:
        expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire, "type": "access"})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=JWT_ALGORITHM)
    return encoded_jwt


def create_refresh_token(user_id: int, remember_me: bool = False, *, password_hash: str | None):
    now = datetime.now(timezone.utc)

    payload = {
        "sub": str(user_id),
        "type": "refresh",
        "jti": str(uuid4()),
        "remember_me": remember_me,
        "pwd": get_password_fingerprint(password_hash),
        "iat": now,
        "exp": now + timedelta(
            days=REFRESH_TOKEN_EXPIRE_DAYS
        ),
    }

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=JWT_ALGORITHM,
    )


def decode_token(
    token: str,
) -> dict:
    return jwt.decode(
        token,
        SECRET_KEY,
        algorithms=[
            JWT_ALGORITHM,
        ],
    )


def verify_access_token(token: str) -> dict:
    try:
        data = decode_token(token)

        if data.get("type") != "access":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token type",
            )

        return data
    
    except PyJWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )
    
    except ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token expired",
        ) from None


def verify_refresh_token(
    token: str,
) -> dict:
    try:
        data = decode_token(token)

        if data.get("type") != "refresh":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token type",
            )

        if not data.get("sub"):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid refresh token",
            )

        jti = data.get("jti")

        if not jti:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid refresh token",
            )
        
        if is_refresh_token_revoked(jti):
            raise HTTPException(
                status_code=401,
                detail="Refresh token revoked",
            )

        return data

    except ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token expired",
        ) from None

    except PyJWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token",
        ) from None


def create_password_reset_token(
    user_id: int,
) -> str:
    print("Creating password reset token")
    jti = str(uuid4())

    now = datetime.now(timezone.utc)

    payload = {"jti": jti, "sub": str(user_id),"type": "password_reset", "iat": now, "exp": now + timedelta(
            minutes=PASSWORD_RESET_TOKEN_EXPIRE_MINUTES
        ),
    }

    token = jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=JWT_ALGORITHM,
    )

    key = f"auth:password_reset:{jti}"


    result = redis.set(
        key,
        str(user_id),
        ex=PASSWORD_RESET_TOKEN_EXPIRE_MINUTES*60,
    )

    print("Redis SET result:", result)
    print("Redis key exists:", redis.exists(key))
    print("Redis key TTL:", redis.ttl(key))

    return token


def consume_password_reset_token(
    jti: str,
    user_id: int,
) -> None:
    key = f"auth:password_reset:{jti}"

    result = redis.getdel(key)

    if result is None:
        raise HTTPException(
            status_code=401,
            detail="Password reset token expired or already used",
        )

    if int(result) != user_id:
        raise HTTPException(
            status_code=401,
            detail="Invalid password reset token",
        )


def verify_password_reset_token(
    token: str,
) -> dict:
    try:
        data = decode_token(token)

        if data.get("type") != "password_reset":
            raise HTTPException(
                status_code=401,
                detail="Invalid token type",
            )
        
        if not data.get("jti"):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid refresh token",
            )

        if not data.get("sub"):
            raise HTTPException(
                status_code=401,
                detail="Invalid reset token",
            )

        return data

    except ExpiredSignatureError:
        raise HTTPException(
            status_code=401,
            detail="Reset token expired",
        ) from None

    except PyJWTError:
        raise HTTPException(
            status_code=401,
            detail="Invalid reset token",
        ) from None


def create_email_verification_token(
    user_id: int,
) -> str:
    now = datetime.now(timezone.utc)

    payload = {
        "sub": str(user_id),
        "type": "email_verification",
        "iat": now,
        "exp": now + timedelta(
            hours=EMAIL_VERIFICATION_EXPIRE_HOURS
        ),
    }

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=JWT_ALGORITHM,
    )


def verify_email_verification_token(
    token: str,
) -> dict:
    try:
        data = decode_token(token)

        if data.get("type") != "email_verification":
            raise HTTPException(
                status_code=401,
                detail="Invalid token type",
            )

        if not data.get("sub"):
            raise HTTPException(
                status_code=401,
                detail="Invalid verification token",
            )

        return data

    except ExpiredSignatureError:
        raise HTTPException(
            status_code=401,
            detail="Verification token expired",
        ) from None

    except PyJWTError:
        raise HTTPException(
            status_code=401,
            detail="Invalid verification token",
        ) from None