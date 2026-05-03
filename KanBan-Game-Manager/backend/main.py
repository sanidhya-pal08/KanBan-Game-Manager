from fastapi import FastAPI , Depends, HTTPException , Header
from sqlalchemy.orm import Session
from schemas import UserCreate, UserLogin , GameResponse , GameCreate, GameUpdate
from models import User, Game
from db import get_db, Base, engine
from fastapi.middleware.cors import CORSMiddleware
from passlib.context import CryptContext
import jwt

pwd_context=CryptContext(schemes=["bcrypt"],deprecated="auto")
app=FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

#function to return a token
def create_token(id):
    payl={"id":id}
    return jwt.encode(payl,"646464","HS256")

#function to get the current user
def get_current_user(authorization: str = Header(...), db: Session = Depends(get_db)):
    x=authorization.split(" ")
    user_id=jwt.decode(x[1],"646464",["HS256"])
    return user_id["id"]

#Registering a user 
@app.post("/users")
async def create_user(item:UserCreate, db: Session=Depends(get_db)):
    hashed_password=pwd_context.hash(item.password)
    existing=db.query(User).filter(User.email_address==item.email_address).first()
    if existing:
        raise HTTPException(status_code=400, detail="User already exists!")
    db_item=User(email_address=item.email_address,password=hashed_password)
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return create_token(db_item.id)

#logging in  a user 
@app.post("/login")
async def login_user(item:UserLogin, db: Session=Depends(get_db)):
    db_user = db.query(User).filter(
        User.email_address == item.email_address
    ).first()
    if not db_user or (not(pwd_context.verify(item.password , db_user.password))):
        raise HTTPException(status_code=401, detail="Invalid username or password")
    return create_token(db_user.id)


#fetching games of a user
@app.get("/games", response_model=list[GameResponse])
async def get_games(db: Session=Depends(get_db) , user_id=Depends(get_current_user)):
    games=db.query(Game).filter(Game.user_id == user_id).all()
    return games


#creating new games for a user
@app.post("/games" , response_model= GameResponse)
async def create_game_card(item: GameCreate,db: Session=Depends(get_db), user_id=Depends(get_current_user)):
    existing = db.query(Game).filter(Game.title==item.title , Game.user_id == user_id).first()
    if existing:
        raise HTTPException(status_code=400, detail="This Game already exists!")
    db_item=Game(title=item.title, wtp=item.wtp, user_id=user_id, status="not_started")
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

#deleting cards
@app.delete("/games/{game_id}")
async def delete(game_id:int,db: Session=Depends(get_db), user_id=Depends(get_current_user)):
    item=db.query(Game).filter(Game.id==game_id, Game.user_id== user_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="This Game does not exist!")
    db.delete(item)
    db.commit()
    return {"message": "Game deleted successfully"}



#UPDATING CARDS(Switching card state)
@app.patch("/games/{game_id}/status", response_model=GameResponse)
async def move_card(game_id:int , db:Session=Depends(get_db), user_id=Depends(get_current_user)):
    item=db.query(Game).filter(Game.id==game_id, Game.user_id==user_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Game not found")
    if item.status=="not_started":
        item.status="started"
        item.wtp=None
        item.hours_spent=0
        item.percent_completed=0

    elif item.status=="started":
        item.status="completed"
        item.percent_completed=100
    
    db.commit()
    db.refresh(item)
    return item

        
#UPDATING CARDS(updating current state)
@app.patch("/games/{game_id}",response_model=GameResponse)
async def update_card(item: GameUpdate, game_id:int ,db:Session=Depends(get_db), user_id=Depends(get_current_user)):
    game=db.query(Game).filter(Game.id==game_id, Game.user_id==user_id).first()
    if not game:
        raise HTTPException(status_code=404, detail="Game not found")
    if item.wtp is not None:
        game.wtp=item.wtp
    if item.hours_spent is not None:
        game.hours_spent=item.hours_spent
    if item.percent_completed is not None:
        game.percent_completed=item.percent_completed
    if item.rating is not None:
        game.rating=item.rating
    db.commit()
    db.refresh(game)
    return game

    

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
