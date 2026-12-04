import os
from fastapi.responses import JSONResponse
from pydantic import BaseModel , EmailStr
from database.database import users
import jwt
from datetime import datetime , timedelta
import re

print("mil gaya")
class verification(BaseModel):
 email: EmailStr
 otp:str

# fastapi here passes the instance to the function

async def emailVerification(request : verification):
 try:
  exist =  users.find_one({
   "email" : request.email
 })

  if not exist:
    return JSONResponse(status_code=404  , content={"message" : "no user found"})

  if exist["isVerified"] == True:
   return JSONResponse(status_code=400 , content={"message" : "User already verified"})

  
  if exist["otp"] != request.otp:
   return JSONResponse(status_code=400 , content={"message" : "Invalid otp"})

  if datetime.now() > exist["otpExpiry"] :
    return JSONResponse(status_code=400 , content={"message" : "The otp is expired "})


  update = users.find_one_and_update({
   "email" : request.email
  } , 
  
  {

   "$set" : {
    "isVerified" : True
   }
  })

  accessToken = jwt.encode(

   {
    "id" : str(exist["_id"]) ,
    "exp" : datetime.utcnow() + timedelta(minutes=15)
   } ,

   os.getenv("JWT_ACCESS_TOKEN"),
   algorithm="HS256"
  )



  refreshToken = jwt.encode(
      {
       "id" : str(exist["_id"]) , 
       "exp": datetime.utcnow() + timedelta(days=30)
       } ,
       os.getenv("JWT_REFRESH_SECRET"),
      algorithm="HS256"
  )

  users.update_one({
   "email" : request.email 
   
  } , 
  
  {
   "$set" : {
    "refreshtoken" : refreshToken
   }
  }
  )

  response =  JSONResponse(status_code=200 , content={"message" : "user verified successfully"})
 
  response.set_cookie(key="refreshToken"
                       , value=refreshToken,
                       httponly=True,
    secure=False,
    samesite="lax",
    max_age=30 * 24 * 60 * 60

                       )

  
  response.set_cookie(key="accessToken"
                       , value=accessToken,
httponly=True,
    secure=False,
    samesite="lax",
    max_age=15* 60


                       )
  return response




 except Exception as error:
  print(error)
  return JSONResponse(status_code=500  , content={"message" : "Internal server error"})
