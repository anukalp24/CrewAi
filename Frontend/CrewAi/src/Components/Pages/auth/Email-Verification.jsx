import React from "react";
import Navbar from "../../Navbar/Navbar";
import "./Email-Verification.css"
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import OtpInput from "react-otp-input";

const EmailVerification = () => {
const navigate = useNavigate()
const [otp, setotp] = useState("")
const [loader, setloader] = useState(false)
const [message, setmessage] = useState("")



const handleadd =  async (e)=>{
setloader(true)
  try {
    setmessage("")
    setloader(true)
 e.preventDefault();

const email = localStorage.getItem("email")
if(!email){
  return navigate("/auth")
}

    
  const verify = await fetch(`http://localhost:8000/emailverification`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
       otp,
        email: localStorage.getItem("email")
    }),
    credentials: "include"
  });
  const verifyReq = await verify.json()

  if (verify.ok) {
navigate("/")
  }

else{
  setmessage(verifyReq.message)
  return
}

}
  
  catch (error) {
   setmessage(error.message)
    return
  }

  finally{
    setloader(false)
  }

  }
  

 
  return (
     <div className="otp-page">
      <div className="otp-card">

        {/* HEADER */}
        <div className="otp-icon">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" />
          </svg>
        </div>

        <div className="otp-header">
          <span className="otp-eyebrow">EMAIL VERIFICATION</span>

          <h2>
            Verify Your <span>Email</span>
          </h2>

          <p className="otp-subtitle">
            We've sent a 6-digit verification code to
          </p>

          <p className="otp-email">
            {localStorage.getItem("email")}
          </p>
        </div>

        {/* OTP FORM */}
        <form className="otp-form">

          <div className="otp-input-group">
            <OtpInput
              value={otp}
              onChange={setotp}
              numInputs={6}
              renderSeparator={<span className="otp-separator" />}
              renderInput={(props) => (
                <input
                  {...props}
                  className="otp-input"
                />
              )}
            />
          </div>

          {message && (
            <p className="otp-error">{message}</p>
          )}

          <button
            onClick={handleadd}
            type="button"
            className="otp-verify-btn"
          >
            {loader ? (
              <div className="loader-2"></div>
            ) : (
              <>
                Verify Email
                <span className="otp-arrow">→</span>
              </>
            )}
          </button>

        </form>

        {/* FOOTER */}
        <div className="otp-footer">
          <p>
            Didn't mean to be here?
            <span
              onClick={() => navigate("/auth")}
              className="otp-back"
            >
              Back to Login
            </span>
          </p>
        </div>

      </div>
    </div>
     
  );
};

export default EmailVerification;
