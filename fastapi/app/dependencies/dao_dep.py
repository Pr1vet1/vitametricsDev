from typing import AsyncGenerator
from contextlib import asynccontextmanager
from sqlalchemy.ext.asyncio import AsyncSession
from app.dao.database import async_session_maker


async def get_session() -> AsyncGenerator[AsyncSession, None]:
    """
    ✅ Основная зависимость для ЧТЕНИЯ (без commit)
    Используется в: get_current_user, /me, /all_users
    """
    async with async_session_maker() as session:
        try:
            yield session
        finally:
            await session.close()


async def get_session_with_commit() -> AsyncGenerator[AsyncSession, None]:
    """
    ✅ Для ЗАПИСИ с автоматическим commit/rollback
    Используется в: register, login, notes/create
    """
    async with async_session_maker() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()


@asynccontextmanager
async def get_session_transaction() -> AsyncGenerator[AsyncSession, None]:
    """
    ✅ Транзакция с явным begin() (сложные операции)
    """
    async with async_session_maker() as session:
        async with session.begin():
            try:
                yield session
            except Exception:
                await session.rollback()
                raise


# ✅ Обратная совместимость
get_session_without_commit = get_session
