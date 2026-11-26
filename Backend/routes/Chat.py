from fastapi import APIRouter
from agents.graph import Chat_function
from middleware.chat_title import title_decider , chat_title
Chat = APIRouter()

def chat_route(request: chat_title ):
    title = title_decider(request)
    return Chat_function(request , title)
# request contains question and chat id
Chat.add_api_route("/chat" , chat_route , methods=["POST"])