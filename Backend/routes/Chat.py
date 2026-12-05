from fastapi import APIRouter
from fastapi.responses import JSONResponse

from agents.graph import Chat_function
from middleware.chat_title import title_decider , chat_title
from middleware.auth import authmiddleware
from fastapi import Request , HTTPException
from database.database import chats
from controllers.Getchats import getchats


Chat = APIRouter()

# here body paramter is the python instance of the chat_title class
def chat_route(request: Request , body: chat_title ):
    auth = authmiddleware(request)

    existing = chats.find_one({
        "chat_id" : body.chat_id
    })



    if existing and existing["owner"] != request.state.user["id"]:
        raise HTTPException(status_code=403 , detail="Access denied")


    titleMiddleware = title_decider(request , body)  # it will send us the title in string and if alredy exist it will send nothing
       
    return Chat_function(body , titleMiddleware)
# request contains question and chat id



async def getchats_route(request: Request):
     auth = authmiddleware(request)

     chat_id = request.query_params.get("chat_id")
     if not chat_id:
      return JSONResponse(
        status_code=400,
        content={"message": "Chat ID is required"}
     )

     chat_id = request.query_params.get("chat_id")
     verify = chats.find_one({
     "chat_id" : chat_id})
               
         
     if verify["owner"] != request.state.user["id"]:
      raise HTTPException(status_code=403, detail="Access denied")

    
     return await getchats(request , chat_id)






Chat.add_api_route("/chat" , chat_route , methods=["POST"])
Chat.add_api_route("/getchats" , getchats_route , methods=["GET"])