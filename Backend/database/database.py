import os
from dotenv import load_dotenv
from pymongo import MongoClient
load_dotenv()

client = MongoClient(os.getenv("MONGODB_URI"))

db = client["CREW_AI"]

users = db["users"] 
chats = db["chats"]