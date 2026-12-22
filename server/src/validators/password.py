from typing import Annotated
from pydantic import Field

PASSWORD_MIN_LENGTH = 15
PASSWORD_MAX_LENGTH = 128

Password = Annotated[
    str,
    Field(
        min_length=PASSWORD_MIN_LENGTH,
        max_length=PASSWORD_MAX_LENGTH,
    ),
]
