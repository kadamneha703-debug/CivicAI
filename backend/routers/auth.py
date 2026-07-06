from fastapi import APIRouter, HTTPException

from schemas.login import LoginRequest

from auth.service import login

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


@router.post("/login")
def login_api(body: LoginRequest):

    result = login(
        body.username,
        body.password,
    )

    if result is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials",
        )

    return result