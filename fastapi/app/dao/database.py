import asyncio
import aiosqlite
from contextlib import asynccontextmanager
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker, declarative_base
from app.dao.models import User

# ✅ Connection POOL + TIMEOUT
DATABASE_URL = "sqlite+aiosqlite:///vitametrics.db"
engine = create_async_engine(
    DATABASE_URL,
    connect_args={"timeout": 30, "check_same_thread": False},  # 🚨 КРИТИЧНО!
    pool_pre_ping=True,
    pool_recycle=300,
    echo=False
)
AsyncSessionLocal = sessionmaker(
    engine, class_=AsyncSession, expire_on_commit=False
)
Base = declarative_base()

async def get_session() -> AsyncSession:
    """Session с автозакрытием"""
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()

@asynccontextmanager
async def get_db():
    """Context manager для БД"""
    async with aiosqlite.connect("vitametrics.db", timeout=30) as conn:
        conn.execute("PRAGMA journal_mode=WAL")  # 🚨 WAL mode!
        conn.execute("PRAGMA busy_timeout=30000")
        conn.execute("PRAGMA synchronous=NORMAL")
        conn.commit()
        yield conn

async def init_db():
    """Инициализация с WAL mode"""
    async with aiosqlite.connect("vitametrics.db", timeout=30) as conn:
        # 🚨 WAL MODE - решает database locked!
        await conn.execute("PRAGMA journal_mode=WAL")
        await conn.execute("PRAGMA busy_timeout=30000")
        await conn.execute("PRAGMA synchronous=NORMAL")
        await conn.execute("PRAGMA foreign_keys=ON")
        await conn.commit()
        
        # Создаём таблицы
        await conn.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE NOT NULL,
                username TEXT UNIQUE NOT NULL,
                hashed_password TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)
        await conn.commit()
        print("✅ БД готова (WAL mode)")
