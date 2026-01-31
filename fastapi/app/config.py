import os
from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict



BASE_DIR = Path(__file__).parent.parent  # Корень проекта
database_url = f"sqlite+aiosqlite:///{BASE_DIR}/data/db.sqlite3"

class Settings(BaseSettings):
    # ✅ Путь к проекту
    BASE_DIR: Path = BASE_DIR
    
    # ✅ SQLite для Windows разработки (без проблем с asyncpg)
    DATABASE_URL: str = "sqlite+aiosqlite:///{BASE_DIR}/data/db.sqlite3".format(BASE_DIR=BASE_DIR)
    
    # ✅ JWT безопасность
    SECRET_KEY: str = "09d25e094faa6ca2556c818166b8a42b9e3e9e3d1f1a2b3c4d5e6f7890abcdef"
    ALGORITHM: str = "HS256"
    
    # ✅ FastAPI
    PROJECT_NAME: str = "Vitametrics API"
    VERSION: str = "1.0.0"
    DEBUG: bool = True
    
    # ✅ CORS для фронтенда
    CORS_ORIGINS: list[str] = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000"
    ]

    class Config:
        # ✅ .env файл в корне проекта
        env_file = BASE_DIR / ".env"
        env_file_encoding = "utf-8"
        case_sensitive = False  # APP_DATABASE_URL или app_database_url
        extra = "ignore"


# ✅ Глобальный экземпляр настроек
settings = Settings()

# ✅ Для совместимости с database.py
database_url = settings.DATABASE_URL
