from fastapi.responses import JSONResponse
from database.database import chats
from fastapi.encoders import jsonable_encoder
def titles(request):

    try:

        exist = list(chats.find({
            "owner" : request.state.user["id"]},
            {"_id": 0, "chat_id": 1, "title": 1}
        ))


        if not exist:
            print("no title")
            return JSONResponse(status_code=400 , content={"message" :  "No chats yet. Start a new conversation!"})



        
        return JSONResponse(status_code=200 , content= jsonable_encoder({"chat" : exist}))
      

    except Exception as error:
        return JSONResponse(status_code=500 , content={"message" : "internal server error"})