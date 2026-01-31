from typing import List
from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.ext.asyncio import AsyncSession

from app.auth.utils import authenticate_user, create_tokens, get_current_user
from app.auth.dao import UsersDAO, EmailModel
from app.auth.schemas import SUserRegister, SUserAddDB, SUserInfo
from app.dependencies.dao_dep import get_session_with_commit, get_session
from app.exceptions import UserAlreadyExistsException

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login")
async def login(
    user_data: EmailModel,  # ✅ JSON {email, password}
    session: AsyncSession = Depends(get_session_with_commit)
):
    """Логин возвращает JSON токены"""
    user = await authenticate_user(session, user_data.email, user_data.password)
    if not user:
        raise HTTPException(status_code=400, detail="Неверный email или пароль")
    
    tokens = create_tokens({"sub": str(user.id)})
    return tokens


@router.post("/register/")
async def register_user(
    user_data: SUserRegister,
    session: AsyncSession = Depends(get_session_with_commit)
) -> dict:
    """Регистрация пользователя"""
    user_dao = UsersDAO(session)
    existing_user = await user_dao.find_one_or_none(filters=EmailModel(email=user_data.email))
    if existing_user:
        raise UserAlreadyExistsException()

    user_data_dict = user_data.model_dump()
    user_data_dict.pop('confirm_password', None)
    await user_dao.add(values=SUserAddDB(**user_data_dict))
    return {'message': 'Вы успешно зарегистрированы!'}


@router.post("/logout")
async def logout():
    """Для JSON токенов — очистка на фронте"""
    return {'message': 'Токены удалены из localStorage'}


@router.get("/me/", response_model=SUserInfo)
async def get_me(
    current_user: User = Depends(get_current_user)  # ✅ User модель
):
    """Информация о текущем пользователе"""
    return SUserInfo.model_validate(current_user)


@router.get("/all_users/", response_model=List[SUserInfo])
async def get_all_users(
    session: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
) -> List[SUserInfo]:
    """Все пользователи (только админы)"""
    if current_user.role.name != "admin":
        raise HTTPException(status_code=403, detail="Только для администраторов")
    
    user_dao = UsersDAO(session)
    users = await user_dao.find_all()
    return [SUserInfo.model_validate(user) for user in users]


@router.post("/refresh")
async def process_refresh_token(
    refresh_token: str = Depends(oauth2_scheme),
    session: AsyncSession = Dependencies(get_session_with_commit)
):
    """Обновление токенов"""
    from jose import jwt, JWTError
    from app.auth.config import SECRET_KEY, ALGORITHM
    
    try:
        payload = jwt.decode(refresh_token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(401, "Неверный refresh токен")
    except JWTError:
        raise HTTPException(401, "Неверный refresh токен")
    
    tokens = create_tokens({"sub": user_id})
    return tokens
