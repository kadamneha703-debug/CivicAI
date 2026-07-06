from fastapi import APIRouter, HTTPException
from schemas.login import LoginRequest
from utils.security import create_access_token

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)

OFFICER_EMAIL = "admin@civicai.in"
OFFICER_PASSWORD = "admin123"


@router.post("/login")
def login(body: LoginRequest):

    if (
        body.email != OFFICER_EMAIL
        or body.password != OFFICER_PASSWORD
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password.",
        )

    token = create_access_token(
        {
            "email": body.email,
            "role": "Officer",
        }
    )

    return {
        "success": True,
        "token": token,
        "message": "Login successful.",
    }