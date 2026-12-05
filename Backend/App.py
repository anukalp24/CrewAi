from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from routes.Chat import Chat
from routes.Tilte import Titles
from routes.user import user
from routes.auth import auth
from datetime import  datetime  , timezone
load_dotenv()

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(Chat)
app.include_router(Titles)
app.include_router(auth)
app.include_router(user)