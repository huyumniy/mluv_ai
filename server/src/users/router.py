from typing import Annotated

from sqlalchemy.orm import Session
from fastapi import APIRouter, status, Depends, HTTPException, UploadFile, File
from src.database import get_db
from src.auth.dependencies import CurrentUser
from src.users.schemas import UserResponse
from uuid import uuid4
from src.storage import save_file, get_file_url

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


@router.put("/me/avatar")
def update_avatar(
    db: DbSession,
    current_user: CurrentUser,
    file: UploadFile
):
    allowed_types = {
        "image/jpeg",
        "image/png",
        "image/webp",
    }

    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Invalid image format",
        )

    avatar_key = save_file(
        file,
        "avatars",
    )

    current_user.avatar_url = avatar_key

    db.commit()
    db.refresh(current_user)

    return {
        "avatar_url": get_file_url(
            current_user.avatar_url
        )
    }


@router.delete(
    "/me/avatar",
    status_code=204,
)
def delete_avatar(
    current_user: CurrentUser,
    db: DbSession,
):
    current_user.avatar_url = None
    db.commit()
