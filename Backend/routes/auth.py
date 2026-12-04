from fastapi import APIRouter
from controllers.signin import signin
from controllers.login import login
from controllers.emailverification import emailVerification
auth = APIRouter()

auth.add_api_route("/signin" , signin , methods=["POST"])
auth.add_api_route("/login" , login , methods=["POST"])
auth.add_api_route("/emailverification" , emailVerification , methods=["POST"])