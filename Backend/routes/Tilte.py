from fastapi import APIRouter
from controllers.Titles import titles
from fastapi import Request
from middleware.auth import authmiddleware
Titles = APIRouter()


def title(request: Request):
    auth = authmiddleware(request)
    return titles(request)

Titles.add_api_route("/titles" , title, methods=["GET"])
