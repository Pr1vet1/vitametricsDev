# app/auth/utils.py
from fastapi import HTTPException, status, Depends 
from fastapi.security import OAuth2PasswordBearer
from passlib.context import CryptContext
from jose import jwt, JWTError
from datetime import datetime, timedelta, timezone
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional
from app.auth.dao import UsersDAO
from app.auth.models import User
from app.auth.schemas import EmailModel
from app.config import settings
from app.dependencies.dao_dep import get_session  # ✅ Только чтение

# ✅ Хэширование паролей
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


def create_tokens(data: dict) -> dict:
    """Создает JSON токены для ответа"""
    now = datetime.now(timezone.utc)

    # AccessToken - 30 минут
    access_expire = now + timedelta(minutes=30)
    access_payload = data.copy()
    access_payload.update({
        "exp": int(access_expire.timestamp()), 
        "type": "access"
    })
    access_token = jwt.encode(
        access_payload,
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM
    )

    # RefreshToken - 7 дней
    refresh_expire = now + timedelta(days=7)
    refresh_payload = data.copy()
    refresh_payload.update({
        "exp": int(refresh_expire.timestamp()), 
        "type": "refresh"
    })
    refresh_token = jwt.encode(
        refresh_payload,
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM
    )
    
    return {
        "access_token": access_token, 
        "refresh_token": refresh_token,
        "token_type": "bearer"
    }


async def authenticate_user(
    session: AsyncSession, 
    email: str, 
    password: str
) -> Optional[User]:
    """Аутентификация через DAO"""
    user_dao = UsersDAO(session)
    user = await user_dao.find_one_or_none(filters=EmailModel(email=email))
    
    if not user or not verify_password(password, user.password):
        return None
    return user  # ✅ Возвращает User модель


# ✅ OAuth2PasswordBearer для FastAPI/Swagger
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")


async def get_current_user(
    token: str = Depends(oauth2_scheme),
    session: AsyncSession = Depends(get_session)
) -> User:
    """Извлекает пользователя из Bearer токена"""
    try:
        payload = jwt.decode(
            token, 
            settings.SECRET_KEY, 
            algorithms=[settings.ALGORITHM]
        )
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Токен отсутствует",
            )
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Неверный токен",
        )
    
    # ✅ Поиск по ID, не по email!
    user_dao = UsersDAO(session)
    user = await user_dao.get(int(user_id))  # Используем метод get(id)
    
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Пользователь не найден",
        )
    return user  # ✅ Возвращает User модель с ролью
