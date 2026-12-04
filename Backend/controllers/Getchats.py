from fastapi import Request, HTTPException
from fastapi.responses import JSONResponse

def getchats(request):

    try:
        # Your backend logic here

        return JSONResponse(
            status_code=200,
            content={
                "message": "Success"
            }
        )

  

    except Exception as error:
        print("ERROR:", repr(error))

        return JSONResponse(
            status_code=500,
            content={
                "message": "Internal server error"
            }
        )