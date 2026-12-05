from fastapi.responses import JSONResponse
from fastapi.encoders import jsonable_encoder
from database.database import users
from bson import ObjectId
def profile(request):
    try:
        print("runned")
        user = users.find_one({
            "_id": ObjectId(request.state.user["id"])
        })
        print(user)

        if not user:
            print("not found")
            return JSONResponse(
                status_code=404,
                content={"message": "User not found"}
            )

        
        user["_id"] = str(user["_id"])
        # we are converting into string here cause json encoders cant serialize the mongo db object id

        return JSONResponse(
            status_code=200,
            content={
                "message": "Profile fetched successfully",
                "data": jsonable_encoder(user)
            }
        )

    

    except Exception as error:
        

        return JSONResponse(
            status_code=500,
            content={"message": "Internal server error"}
        )

     