from pydantic import BaseModel, EmailStr

class UserCreate(BaseModel):
    email_address: EmailStr
    password: str

class UserLogin(BaseModel):
    email_address: EmailStr
    password: str

class GameResponse(BaseModel):
    user_id: int
    id: int
    title: str
    status: str
    wtp: int | None = None
    rating: int | None = None
    hours_spent: int | None = None
    percent_completed: int | None = None

class GameCreate(BaseModel):
    title: str
    wtp: int | None = None

class GameUpdate(BaseModel):
    wtp: int | None = None
    rating: int | None = None
    hours_spent: int | None = None
    percent_completed: int | None = None