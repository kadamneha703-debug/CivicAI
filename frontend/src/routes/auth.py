from fastapi import APIRouter

from schemas.login import (
    LoginRequest,
    LoginResponse,
)

from utils.security import (
    create_access_token,
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)

# Hardcoded Officer
OFFICER_EMAIL = "admin@gmail.com"
OFFICER_PASSWORD = "admin123"


@router.post(
    "/login",
    response_model=LoginResponse,
)
def login(body: LoginRequest):

    if (
        body.email != OFFICER_EMAIL
        or body.password != OFFICER_PASSWORD
    ):

        return LoginResponse(
            success=False,
            message="Invalid email or password.",
        )

    token = create_access_token(
        {
            "email": OFFICER_EMAIL,
            "role": "Officer",
        }
    )

    return LoginResponse(
        success=True,
        token=token,
        message="Login successful.",
    )