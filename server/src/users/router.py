from typing import Annotated

from sqlalchemy.orm import Session
from fastapi import APIRouter, status, Depends, HTTPException, UploadFile, File
from src.database import get_db
from src.auth.dependencies import CurrentUser
from src.users.schemas import UserResponse, UserUpdate
from uuid import uuid4
from io import BytesIO
from starlette.datastructures import Headers
from src.users import service
from src.auth.limits import check_auth_limit
from src.storage import save_file, get_file_url
from src.validators.avatar import validate_avatar

router = APIRouter(
    prefix="/users",
    tags=["Users"],
)

DbSession = Annotated[
    Session,
    Depends(get_db),
]


@router.get("/status")
def users_status():
    return {
        "status": "ok"
    }


@router.get(
    "/me",
    response_model=UserResponse,
)
def get_me(
    current_user: CurrentUser,
):
    return current_user


@router.patch(
    "/me",
    response_model=UserResponse,
)
def update_me(
    db: DbSession,
    data: UserUpdate,
    current_user: CurrentUser,
):
    if data.password is not None:
        check_auth_limit(
            key=f"auth:change-password:{current_user.id}",
            limit=5,
            ttl=300,
        )
    
    result = service.update(
        db,
        current_user,
        data,
    )

    return result


@router.put(
    "/me/avatar",
    response_model=UserResponse,
)
def update_avatar(
    db: DbSession,
    current_user: CurrentUser,
    file: UploadFile,
):
    check_auth_limit(
        key=f"auth:avatar:{current_user.id}",
        limit=5,
        ttl=300,
    )
    return service.update_avatar(
        db,
        current_user,
        file,
    )


@router.delete(
    "/me/avatar",
    status_code=204,
)
def delete_avatar(
    current_user: CurrentUser,
    db: DbSession,
):
    check_auth_limit(
        key=f"auth:avatar:{current_user.id}",
        limit=5,
        ttl=300,
    )
    service.delete_avatar(db, current_user)
