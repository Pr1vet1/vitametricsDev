from pydantic import BaseModel, ConfigDict, EmailStr, Field, model_validator
from typing import Self
from passlib.context import CryptContext
from sqlalchemy.ext.asyncio import AsyncSession
from app.auth.dao import UsersDAO


pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class EmailModel(BaseModel):
    email: EmailStr = Field(description="Электронная почта")
    
    model_config = ConfigDict(from_attributes=True)


class SUserRegister(EmailModel):
    password: str = Field(min_length=8, max_length=50, description="Пароль")
    confirm_password: str = Field(min_length=8, max_length=50, description="Повторите пароль")

    @model_validator(mode="after")
    def check_password_match(self) -> Self:
        if self.password != self.confirm_password:
            raise ValueError("Пароли не совпадают")
        return self

    @model_validator(mode="before")
    @classmethod
    def hash_password(cls, values: dict) -> dict:
        """Хешируем пароль ПОСЛЕ валидации"""
        password = values.get("password")
        if password and isinstance(password, str):
            values["password"] = pwd_context.hash(password)
        return values


class SUserAddDB(EmailModel):
    """Для создания в БД"""
    password: str = Field(min_length=60, description="Хешированный пароль (bcrypt)")
    role_id: int = Field(default=1, description="ID роли (по умолчанию 1)")

    model_config = ConfigDict(from_attributes=True)


class SUserAuth(EmailModel):
    """Для логина"""
    password: str = Field(min_length=8, max_length=50, description="Пароль")


class RoleModel(BaseModel):
    id: int = Field(description="Идентификатор роли")
    name: str = Field(description="Название роли")

    model_config = ConfigDict(from_attributes=True)


class SUserInfo(BaseModel):
    id: int = Field(description="Идентификатор пользователя")
    email: EmailStr
    role_id: int = Field(description="ID роли")
    role_name: str = Field(description="Название роли")

    model_config = ConfigDict(from_attributes=True)


@model_validator(mode='before')
def validate_user_info(cls, v):
    """Конвертируем User модель в SUserInfo"""
    if hasattr(v, 'role') and v.role:
        return {
            "id": v.id,
            "email": v.email,
            "role_id": v.role.id,
            "role_name": v.role.name
        }
    return v
