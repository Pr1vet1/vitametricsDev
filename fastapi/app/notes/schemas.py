from pydantic import BaseModel, ConfigDict
from typing import Optional

class NoteCreate(BaseModel):
    title: str
    content: Optional[str] = ""
    
    model_config = ConfigDict(from_attributes=True)

class NoteResponse(BaseModel):
    id: int
    title: str
    content: str
    user_id: int
    
    model_config = ConfigDict(from_attributes=True)
