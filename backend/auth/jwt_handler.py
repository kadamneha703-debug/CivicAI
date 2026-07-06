from jose import jwt
from datetime import datetime, timedelta

SECRET_KEY = "civicai-secret-key"

ALGORITHM = "HS256"


def create_access_token(username: str):

    expire = datetime.utcnow() + timedelta(hours=8)

    payload = {
        "sub": username,
        "exp": expire,
    }

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM,
    )