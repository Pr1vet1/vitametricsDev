from fastapi import APIRouter, Depends, HTTPException
from typing import List
from loguru import logger

from app.notes.dao import NotesDAO
from app.notes.schemas import NoteCreate, NoteResponse
from app.auth.dependencies import get_current_user
from app.database import get_session

router = APIRouter()

@router.post("/", response_model=NoteResponse, status_code=201)
async def create_note(
    note: NoteCreate,
    user=Depends(get_current_user),
    session=Depends(get_session),
    dao: NotesDAO=Depends(lambda: NotesDAO(session))
):
    """Создание заметки"""
    logger.info(f"📥 POST /notes/ {note.title[:30]}...")
    note_db = await dao.create(user.id, note.title, note.content or "")
    logger.info(f"✅ Создана заметка ID={note_db.id}")
    return NoteResponse.model_validate(note_db)

@router.get("/", response_model=List[NoteResponse])
async def get_notes(
    user=Depends(get_current_user),
    session=Depends(get_session),
    dao: NotesDAO=Depends(lambda: NotesDAO(session))
):
    """Все заметки пользователя"""
    logger.info(f"📥 GET /notes/ user={user.id}")
    notes = await dao.get_all(user.id)
    return [NoteResponse.model_validate(note) for note in notes]

@router.put("/{note_id}", response_model=NoteResponse)
async def update_note(
    note_id: int,
    note: NoteCreate,
    user=Depends(get_current_user),
    session=Depends(get_session),
    dao: NotesDAO=Depends(lambda: NotesDAO(session))
):
    """Обновление заметки"""
    logger.info(f"📥 PUT /notes/{note_id} title={note.title[:30]}...")
    
    updated = await dao.update(note_id, user.id, note.title, note.content or "")
    
    if not updated:
        logger.warning(f"⚠️ Заметка {note_id} не найдена для user {user.id}")
        raise HTTPException(status_code=404, detail="Note not found")
    
    note_db = await dao.get(note_id, user.id)
    logger.info(f"✅ Обновлена заметка ID={note_id}")
    return NoteResponse.model_validate(note_db)

@router.delete("/{note_id}")
async def delete_note(
    note_id: int,
    user=Depends(get_current_user),
    session=Depends(get_session),
    dao: NotesDAO=Depends(lambda: NotesDAO(session))
):
    """Удаление заметки"""
    logger.info(f"📥 DELETE /notes/{note_id}")
    deleted = await dao.delete(note_id, user.id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Note not found")
    logger.info(f"✅ Удалена заметка ID={note_id}")
    return {"message": "Note deleted"}
