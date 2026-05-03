from db  import Base
from sqlalchemy import Column , Integer , String , ForeignKey

class User(Base):
    __tablename__="users"
    id=Column(Integer,primary_key=True, index=True)
    email_address=Column(String,index=True)
    password=Column(String)

class Game(Base):
    __tablename__="games"
    user_id=Column(Integer, ForeignKey("users.id"),index=True)
    id=Column(Integer, primary_key=True, index=True)
    title=Column(String)
    status=Column(String)  # "not_started", "started", "completed"
    wtp=Column(Integer, nullable=True)
    rating=Column(Integer, nullable=True)
    hours_spent=Column(Integer, nullable=True)
    percent_completed=Column(Integer, nullable=True)


