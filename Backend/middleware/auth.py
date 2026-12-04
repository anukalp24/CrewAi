import jwt
from fastapi.responses import JSONResponse
from fastapi import Request , HTTPException
import os



def authmiddleware(request: Request):
    try:

       accessToken = request.cookies.get("refreshToken")
       verify = jwt.decode(accessToken , os.getenv("JWT_REFRESH_SECRET") , algorithms=["HS256"])

       request.state.user = verify
    except Exception as error:
     
     print(error)
     raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )  
