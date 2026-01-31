from datetime import datetime, timezone
from fastapi import Request, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError, ExpiredSignatureError
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional

from app.auth.dao import UsersDAO
from app.auth.models import User
from app.config import settings
from app.dependencies.dao_dep import get_session  # ✅ get_session без commit
from app.exceptions import (
    TokenNoFound, NoJwtException, TokenExpiredException, 
    NoUserIdException, UserNotFoundException, ForbiddenException
)


# ✅ Совместимость с предыдущей системой (куки + header)
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login", auto_error=False)


async def get_token_from_header(token: str = Depends(oauth2_scheme)) -> str:
    """Из Bearer токена в заголовке"""
    if token:
        return token
    raise TokenNoFound("Access токен не найден")


async def get_token_from_cookies(request: Request) -> str:
    """Из кук (fallback)"""
    token = request.cookies.get('user_access_token')
    if not token:
        raise TokenNoFound("Access токен не найден в куках")
    return token


async def get_refresh_token(request: Request) -> str:
    """Refresh токен из кук"""
    token = request.cookies.get('user_refresh_token')
    if not token:
        raise TokenNoFound("Refresh токен не найден")
    return token


async def get_current_user(
    request: Request,
    token: str = Depends(get_token_from_header),
    session: AsyncSession = Depends(get_session)
) -> User:
    """✅ Универсальная проверка access_token"""
    try:
        # Декодируем токен
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
    except ExpiredSignatureError:
        raise TokenExpiredException("Access токен истек")
    except JWTError:
        raise NoJwtException("Неверный access токен")

    # Проверяем срок действия
    expire: Optional[int] = payload.get('exp')
    if expire:
        expire_time = datetime.fromtimestamp(expire, tz=timezone.utc)
        if expire_time < datetime.now(timezone.utc):
            raise TokenExpiredException("Access токен истек")

    user_id: Optional[str] = payload.get('sub')
    if not user_id:
        raise NoUserIdException("ID пользователя не найден в токене")

    # ✅ Используем метод get() из BaseDAO
    user = await UsersDAO(session).get(int(user_id))
    if not user:
        raise UserNotFoundException("Пользователь не найден")
    
    return user


async def get_current_active_user(
    current_user: User = Depends(get_current_user)
) -> User:
    """Проверяем активность пользователя"""
    return current_user


async def get_current_admin_user(
    current_user: User = Depends(get_current_user)
) -> User:
    """✅ Проверка админа по роли"""
    # role_id 3,4 или role.name == "admin"
    if current_user.role.name == "admin" or current_user.role.id in [3, 4]:
        return current_user
    raise ForbiddenException("Требуются права администратора")


async def check_refresh_token(
    request: Request,
    token: str = Depends(get_refresh_token),
    session: AsyncSession = Depends(get_session)
) -> User:
    """✅ Проверка refresh токена для /refresh"""
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        
        # Проверяем тип токена
        if payload.get("type") != "refresh":
            raise NoJwtException("Это не refresh токен")
            
        user_id = payload.get("sub")
        if not user_id:
            raise NoJwtException("ID пользователя не найден")

        user = await UsersDAO(session).get(int(user_id))
        if not user:
            raise UserNotFoundException("Пользователь не найден")
            
        return user
        
    except ExpiredSignatureError:
        raise TokenExpiredException("Refresh токен истек")
    except JWTError:
        raise NoJwtException("Неверный refresh токен")


# ✅ Для обратной совместимости с роутером
async def get_current_user_header(
    token: str = Depends(oauth2_scheme),
    session: AsyncSession = Depends(get_session)
) -> User:
    """Только для роутера (без Request)"""
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        user_id = payload.get("sub")
        if not user_id:
            raise HTTPException(status_code=401, detail="Неверный токен")
    except JWTError:
        raise HTTPException(status_code=401, detail="Неверный токен")
    
    user = await UsersDAO(session).get(int(user_id))
    if not user:
        raise HTTPException(status_code=401, detail="Пользователь не найден")
    return user
