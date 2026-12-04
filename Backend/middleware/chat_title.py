from datetime import date , datetime , timezone
from database.database import chats
from fastapi.responses import JSONResponse
from langchain_core.messages import SystemMessage , HumanMessage
from services.llm import llm 
from pydantic import BaseModel , Field , field_validator

class chat_title(BaseModel):
   question: str = Field(min_length=1 , max_length=10_000 , strict=True)
   chat_id : str
# check whether this chat already exist and have the title
# we can skip writing chat_title here cause alreay imported in the route and is validated so we can directly do like this perfect
def title_decider(request , body):
    question = body.question
    chat_id = body.chat_id
    try:
        existing_chat = chats.find_one({
           "owner" : request.state.user["id"],
            "chat_id" : chat_id
        })

        if  existing_chat:
         return
        
        def title_generator(question : str):
           result = llm.invoke([SystemMessage(content="""You are a chat title generator.
           Generate a short, meaningful title based on the user's first message.
           Rules:
           - Maximum 5 words.
           - Capture the main topic.
           - Do not answer the user's question.
           - Do not use quotation marks.
           - Return only the title.
           Return your output as a plain string
           """) , HumanMessage(content=question)])
           

           return result.content.strip()
           
        title = title_generator(question)

        db_insert = chats.insert_one({
        "chat_id" : chat_id,
        "owner" : request.state.user["id"],
        "title" : title,
        "created_at" : datetime.now(timezone.utc)
        })
# here i have written owner cause i want to load all the chattitles and in existing chat i have mentioned owner also cause it provides an extra layer of security 
        return {
    "title": title,
    "chat_id": chat_id
        }


    except Exception as error:
        print("TITLE ERROR:", repr(error))
        raise error
    