from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi.security import OAuth2PasswordRequestForm, OAuth2PasswordBearer
from admin_src.core.db import get_db
from admin_src.service.auth import UserAuthService
from admin_src.utils.auth import get_current_user_with_role
from typing import Annotated, Optional
from admin_src.schemas.user import RegisterData
from sharq_models.models import User  # type: ignore
from sharq_models.models.user import Role  # type: ignore

optional_oauth2 = OAuth2PasswordBearer(tokenUrl="/api/auth/login", auto_error=False)

auth_router = APIRouter(prefix="/auth", tags=["Auth"])


def get_auth_servie(db: AsyncSession = Depends(get_db)):
    return UserAuthService(db=db)


async def _admin_exists(db: AsyncSession) -> bool:
    stmt = select(User).join(Role, User.role_id == Role.id).where(Role.name == "admin")
    result = await db.execute(stmt)
    return result.scalars().first() is not None


@auth_router.post("/login")
async def login(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()],
    service: Annotated[UserAuthService, Depends(get_auth_servie)],
):
    return await service.login(form_data=form_data)


async def _admin_or_bootstrap(
    token: Annotated[Optional[str], Depends(optional_oauth2)] = None,
    db: AsyncSession = Depends(get_db),
):
    if not await _admin_exists(db):
        return None
    if not token:
        from fastapi import HTTPException
        raise HTTPException(status_code=401, detail="Not authenticated")
    return await get_current_user_with_role(["admin"], token=token, db=db)


@auth_router.post("/register")
async def register_user(
    user_data: RegisterData,
    service: Annotated[UserAuthService, Depends(get_auth_servie)],
    _: Annotated[Optional[User], Depends(_admin_or_bootstrap)] = None,
):
    return await service.register(user_data=user_data)
