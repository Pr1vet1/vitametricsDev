from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional, Dict, Any, List
from sqlalchemy import select, and_
from pydantic import BaseModel

from app.dao.base import BaseDAO
from app.auth.models import User


class EmailModel(BaseModel):
    email: str


class UsersDAO(BaseDAO):
    model = User
    
    def __init__(self, session: AsyncSession):
        self.session = session
        super().__init__(session=session)
    
    async def find_one_or_none(self, filters: EmailModel) -> Optional[User]:
        """Поиск по email"""
        stmt = select(User).where(User.email == filters.email)
        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()
    
    async def find_all(self) -> List[User]:
        """Все пользователи с ролями"""
        stmt = select(User)
        result = await self.session.execute(stmt)
        return result.scalars().all()
    
    async def get(self, id: int) -> Optional[User]:
        """По ID с ролью"""
        stmt = select(User).options(joinedload(User.role)).where(User.id == id)
        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()
