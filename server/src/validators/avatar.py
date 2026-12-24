from io import BytesIO

from fastapi import HTTPException, UploadFile
from PIL import Image, ImageOps

MAX_FILE_SIZE = 5 * 1024 * 1024
MAX_PIXELS = 16_000_000

ALLOWED_FORMATS = ["JPEG", "PNG", "WEBP"]


def validate_avatar(file: UploadFile) -> bytes:
    content = file.file.read(MAX_FILE_SIZE + 1)

    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Avatar must not exceed 5 MB",
        )

    try:
        with Image.open(
            BytesIO(content),
            formats=ALLOWED_FORMATS,
        ) as image:
            if image.width * image.height > MAX_PIXELS:
                raise HTTPException(
                    status_code=400,
                    detail="Image dimensions are too large",
                )

            image = ImageOps.exif_transpose(image)
            image.thumbnail((512, 512))
            image = image.convert("RGBA")
            image.info.clear()

            output = BytesIO()
            image.save(output, format="WEBP", quality=85)

            return output.getvalue()

    except (OSError, Image.DecompressionBombError):
        raise HTTPException(
            status_code=415,
            detail="Invalid or unsupported image",
        ) from None
