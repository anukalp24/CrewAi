from datetime import date , datetime , timezone
from database.database import chats
from langchain_groq import ChatGroq
from fastapi.responses import JSONResponse
from langchain_core.messages import SystemMessage , HumanMessage
title_llm = ChatGroq(model="openai/gpt-oss-120b")
from pydantic import BaseModel , Field , field_validator

class chat_title(BaseModel):
   question: str = Field(min_length=1 , max_length=10_000 , strict=True)
   chat_id : str
# check whether this chat already exist and have the title
# we can skip writing chat_title here cause alreay imported in the route and is validated so we can directly do like this perfect.


def title_decider(request):
    question = request.question
    chat_id = request.chat_id
    try:
        existing_chat = chats.find_one({
            "chat_id" : chat_id
        })

        if  existing_chat:
         return existing_chat["title"]
        def title_generator(question : str):
           result = title_llm.invoke([SystemMessage(content="""You are a chat title generator.
           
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
           "title" : title,
           "created_at" : datetime.now(timezone.utc)
        })

        return title


    except Exception as error:
        print("TITLE ERROR:", repr(error))
        raise error
    