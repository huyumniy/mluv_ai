from datetime import datetime
from pydantic import field_serializer
from src.config import settings
from src.validators.password import Password

from pydantic import (
    BaseModel,
    ConfigDict,
    EmailStr,
    Field,
)


class UserCreate(BaseModel):
    email: EmailStr
    password: Password

    username: str = Field(
        min_length=4,
        max_length=32,
    )

class UserUpdate(BaseModel):
    password: Password | None = None
    current_password: str | None = None

    username: str | None = Field(
        default=None,
        min_length=4,
        max_length=32,
    )

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    username: str
    created_at: datetime
    avatar_url: str | None = None

    @field_serializer("avatar_url")
    def serialize_avatar_url(
        self,
        avatar_url: str | None,
    ) -> str | None:
        if not avatar_url:
            return None

        if avatar_url.startswith(("https://", "http://")):
            return avatar_url

        return (
            f"{settings.backend_url.rstrip('/')}"
            f"/media/{avatar_url.lstrip('/')}"
        )

    model_config = ConfigDict(
        from_attributes=True,
    )