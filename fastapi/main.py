from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from pydantic import BaseModel
import aiosqlite
import hashlib
import uvicorn
from typing import List

app = FastAPI(title="Vitametrics API")

# ✅ CORS - ВСЕ ПОРТЫ
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login", auto_error=False)

class UserCreate(BaseModel):
    email: str
    username: str
    password: str

class LoginCreate(BaseModel):
    email: str
    password: str

class NoteCreate(BaseModel):
    title: str
    content: str

# ✅ DB Context Manager - FIXED!
async def get_db():
    async with aiosqlite.connect("vitametrics.db", timeout=30) as conn:
        await conn.execute("PRAGMA journal_mode=WAL")
        await conn.execute("PRAGMA busy_timeout=30000")
        await conn.commit()
        yield conn

@app.on_event("startup")
async def startup():
    async with aiosqlite.connect("vitametrics.db") as conn:
        await conn.executescript("""
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE NOT NULL,
                username TEXT UNIQUE NOT NULL,
                hashed_password TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
            
            CREATE TABLE IF NOT EXISTS notes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                content TEXT NOT NULL,
                user_id INTEGER NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users (id)
            );
        """)
        await conn.commit()
    print("✅ БД готова!")

@app.get("/")
async def root():
    return {"message": "✅ API работает!"}

# AUTH
@app.post("/auth/register")
async def register(user_data: UserCreate, db=Depends(get_db)):
    async with db.execute("SELECT id FROM users WHERE email = ?", (user_data.email,)) as cursor:
        if await cursor.fetchone(): raise HTTPException(400, "Email занят")
    
    async with db.execute("SELECT id FROM users WHERE username = ?", (user_data.username,)) as cursor:
        if await cursor.fetchone(): raise HTTPException(400, "Username занят")
    
    hashed_pw = hashlib.sha256(user_data.password.encode()).hexdigest()
    await db.execute("INSERT INTO users (email, username, hashed_password) VALUES (?, ?, ?)",
                    (user_data.email, user_data.username, hashed_pw))
    await db.commit()
    return {"access_token": f"jwt-{user_data.username}", "message": "✅ Зарегистрирован"}

@app.post("/auth/login")
async def login(user_data: LoginCreate, db=Depends(get_db)):
    async with db.execute("SELECT id, username, hashed_password FROM users WHERE email = ?", (user_data.email,)) as cursor:
        user_row = await cursor.fetchone()
    
    if not user_row or hashlib.sha256(user_data.password.encode()).hexdigest() != user_row[2]:
        raise HTTPException(401, "Неверные данные")
    
    token = f"jwt-{user_row[1]}"
    return {"access_token": token, "user_id": user_row[0], "username": user_row[1]}

# ✅ NOTES CRUD - Гостевой ID=1
@app.get("/notes/")
async def get_notes(token: str = Depends(oauth2_scheme), db=Depends(get_db)):
    print(f"🔑 GET notes token: {token[:20] if token else 'NO TOKEN'}")
    
    if not token or token == "jwt-guest":
        user_id = 1  # Гость
    else:
        username = token[4:]
        async with db.execute("SELECT id FROM users WHERE username = ?", (username,)) as cursor:
            user_row = await cursor.fetchone()
            if not user_row: return []
            user_id = user_row[0]
    
    async with db.execute("SELECT id, title, content, user_id FROM notes WHERE user_id = ? ORDER BY created_at DESC", (user_id,)) as cursor:
        notes = []
        async for row in cursor:
            notes.append({"id": row[0], "title": row[1], "content": row[2], "user_id": row[3]})
    return notes

@app.post("/notes/")
async def create_note(note: NoteCreate, token: str = Depends(oauth2_scheme), db=Depends(get_db)):
    print(f"📝 CREATE token: {token[:20] if token else 'NO TOKEN'}")
    
    if not token: 
        user_id = 1  # Гость
    elif token == "jwt-guest":
        user_id = 1
    else:
        username = token[4:]
        async with db.execute("SELECT id FROM users WHERE username = ?", (username,)) as cursor:
            user_row = await cursor.fetchone()
            if not user_row: raise HTTPException(401, "Пользователь не найден")
            user_id = user_row[0]
    
    await db.execute("INSERT INTO notes (title, content, user_id) VALUES (?, ?, ?)", 
                    (note.title, note.content, user_id))
    await db.commit()
    
    async with db.execute("SELECT id, title, content, user_id FROM notes WHERE user_id = ? ORDER BY id DESC LIMIT 1", (user_id,)) as cursor:
        new_note = await cursor.fetchone()
    
    print(f"✅ Создана заметка ID={new_note[0]}")
    return {"id": new_note[0], "title": new_note[1], "content": new_note[2], "user_id": new_note[3]}

@app.put("/notes/{note_id}")
async def update_note(note_id: int, note: NoteCreate, token: str = Depends(oauth2_scheme), db=Depends(get_db)):
    print(f"✏️ UPDATE {note_id}")
    
    if not token: user_id = 1
    elif token == "jwt-guest": user_id = 1
    else:
        username = token[4:]
        async with db.execute("SELECT id FROM users WHERE username = ?", (username,)) as cursor:
            user_row = await cursor.fetchone()
            if not user_row: raise HTTPException(401, "Пользователь не найден")
            user_id = user_row[0]
    
    await db.execute("UPDATE notes SET title = ?, content = ? WHERE id = ? AND user_id = ?", 
                    (note.title, note.content, note_id, user_id))
    if db.total_changes == 0:
        raise HTTPException(404, "Заметка не найдена")
    await db.commit()
    
    async with db.execute("SELECT id, title, content, user_id FROM notes WHERE id = ?", (note_id,)) as cursor:
        updated_note = await cursor.fetchone()
    
    return {"id": updated_note[0], "title": updated_note[1], "content": updated_note[2], "user_id": updated_note[3]}

@app.delete("/notes/{note_id}")
async def delete_note(note_id: int, token: str = Depends(oauth2_scheme), db=Depends(get_db)):
    print(f"🗑️ DELETE {note_id}")
    
    if not token: user_id = 1
    elif token == "jwt-guest": user_id = 1
    else:
        username = token[4:]
        async with db.execute("SELECT id FROM users WHERE username = ?", (username,)) as cursor:
            user_row = await cursor.fetchone()
            if not user_row: raise HTTPException(401, "Пользователь не найден")
            user_id = user_row[0]
    
    await db.execute("DELETE FROM notes WHERE id = ? AND user_id = ?", (note_id, user_id))
    if db.total_changes == 0:
        raise HTTPException(404, "Заметка не найдена")
    await db.commit()
    return {"message": "✅ Удалено"}

if __name__ == "__main__":
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)
