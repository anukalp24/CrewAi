# whats a llm gateway?
# llm gateway is a smart middleware that sits between your application and multiple llm providers 

# core capabilities:-
# 1: load balancing foe ex if theres  a lot of load on groq api it will use some other
# 2 smart routing :- it will send the req to llm providers based on the req.
# 3: Automatic fallbacks:- suppose nay error or token is finished of that particular api provider then it will route to some other api provider
# 4:caching:- suppose if many users askign same ques so it will cached that 
# 5observability : - how every dollar and all info about token and request u can see through langsmith and all
# 5th: guardrails:- it also supports guardrails liek for ex we dont want the pan card details to even reach to the llm providers
# 6th:- evals
# 7th:- rate limitin

import litellm
from urllib import response
import warnings
import logging
import os
from dotenv import load_dotenv
load_dotenv()
from litellm import completion , completion_cost
from litellm.caching import Cache
litellm.cache = Cache(type="disk")

# # completion is a function provided by litellm its job is to send your prompt to the selected llm provider and returns the models response

# groq_ai = completion(model="groq/openai/gpt-oss-120b" , messages=[{"role" : "user" , "content" : "Explain RAG in one sentence"}])
# print(groq_ai.choices[0].message.content)

# google_ai = completion(
#     model="gemini/gemini-3.5-flash",
#     messages=[{"role": "user", "content": "Explain RAG in one sentence"}]
# )  
# print(google_ai.choices[0].message.content)


# automatic fallbacks when one of the model providers  goes out or fail

# this whole is litellm python sdk
# The SDK runs inside your Python application. You don't need to start another server.
response = completion(
    model="groq/openai/gpt-oss-120b",
    messages=[{"role" : "user" , "content" : "What is an LLm gateway"}],
    fallbacks=[
        "gemini/gemini-3.5-flash"
    ]
    ) 
print("Cache hit:", response._hidden_params.get("cache_hit"))
print(response.choices[0].message.content[:200]) # Python string slicing.

# # cost tracking __ know where your money goes

# cost = completion_cost(completion_response = response , custom_llm_provider="groq")
# print(cost)


# caching __ dont pay teice for the same question 


