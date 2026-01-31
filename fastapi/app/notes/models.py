from sqlalchemy import ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from datetime import datetime
from app.dao.database import Base  # ✅ Современный Base
from app.auth.models import User   # ✅ Импорт User


class Note(Base):
    __tablename__ = "notes"  # ✅ Явное имя таблицы
    
    # ✅ Современный SQLAlchemy 2.0 синтаксис
    content: Mapped[str] = mapped_column(Text, nullable=False)
    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"), 
        nullable=False, 
        index=True  # ✅ Индекс для быстрых запросов
    )
    
    # ✅ Автоматические timestamps из Base
    # created_at и updated_at уже есть в родительском Base!
    
    # ✅ Связь с пользователем
    user: Mapped["User"] = relationship(
        "User", 
        back_populates="notes",
        lazy="joined"  # ✅ Роль подгружается сразу
    )
    
    def __repr__(self) -> str:
        return f"Note(id={self.id}, content='{self.content[:30]}...', user_id={self.user_id})"
