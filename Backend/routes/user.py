from fastapi import APIRouter
from controllers.profile import profile
from middleware.auth import authmiddleware
from fastapi import Request
user = APIRouter()

def profile_route(request: Request):
    auth = authmiddleware(request)
    return profile(request)


user.add_api_route("/profile" , profile_route , methods=["GET"])