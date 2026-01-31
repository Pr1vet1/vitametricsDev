from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_
from sqlalchemy.orm import joinedload
from pydantic import BaseModel
from loguru import logger

from app.dao.base import BaseDAO
from app.notes.models import Note

class NotesDAO(BaseDAO[Note]):
    model = Note
    
    def __init__(self, session: AsyncSession):
        super().__init__(session)

    async def get_all(self, user_id: int) -> List[Note]:
        logger.info(f"📋 Получение заметок user={user_id}")
        stmt = select(Note).options(joinedload(Note.user)).where(Note.user_id == user_id)
        result = await self._session.execute(stmt)
        return result.scalars().all()

    async def create(self, user_id: int, title: str, content: str) -> Note:
        logger.info(f"📝 Создание заметки: {title[:50]}...")
        note_data = {"title": title, "content": content, "user_id": user_id}
        note = await self.add(Note(**note_data))
        logger.info(f"✅ Создана заметка ID={note.id}")
        return note

    async def get(self, note_id: int, user_id: int) -> Note | None:
        logger.info(f"🔍 Поиск заметки {note_id} для user={user_id}")
        stmt = select(Note).options(joinedload(Note.user)).where(
            and_(Note.id == note_id, Note.user_id == user_id)
        )
        result = await self._session.execute(stmt)
        return result.scalar_one_or_none()

    async def delete(self, note_id: int, user_id: int) -> bool:
        logger.info(f"🗑️ Удаление заметки {note_id}")
        class NoteFilter(BaseModel):
            id: int
            user_id: int
        result = await self.delete(NoteFilter(id=note_id, user_id=user_id))
        logger.info(f"✅ Удалено: {result}")
        return result > 0

    async def update(self, note_id: int, user_id: int, title: str, content: str) -> bool:
        logger.info(f"✏️ Обновление заметки {note_id}: {title[:50]}...")
        class NoteFilter(BaseModel):
            id: int
            user_id: int
        
        class NoteUpdate(BaseModel):
            title: str
            content: str

        result = await self.update(
            filters=NoteFilter(id=note_id, user_id=user_id),
            values=NoteUpdate(title=title, content=content)
        )
        logger.info(f"✅ Обновлено: {result}")
        return result > 0
