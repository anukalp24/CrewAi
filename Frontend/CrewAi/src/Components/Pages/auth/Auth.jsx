import React, { useState } from "react";
import "./Auth.css";
import banner from "../../../assets/CrewAi_auth_banner.png";
import { useNavigate } from "react-router-dom";
const Auth = () => {
  const navigate = useNavigate()
  const [IsSignup, setIsSignup] = useState(true);
const [loader, setloader] = useState(false)
const [data, setdata] = useState({
name: "",
email: "",
password: ""
})

const [error, seterror] = useState("")

  const handleAuth = async (e)=>{

    try {
      setloader(true)
    e.preventDefault()
seterror("")
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^_+-])[A-Za-z\d@$!%*?&#^_+-]{8,}$/;

  localStorage.setItem("email" , data.email)

    if(IsSignup){

      if(data.password){

        if(!passwordRegex.test(data.password)){
          return seterror("Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character.")
        }
      }
const req = await fetch("http://localhost:8000/signin" , {
  headers: { "Content-Type": "application/json" },
method: "POST",
body: JSON.stringify(data)
      })

      const res = await req.json()

      if(req.ok){
        navigate("/email-verification")
      }


      else{
        seterror(res.message)

      }
      




    }


    else{
      const req = await fetch("http://localhost:8000/login" , {
  headers: { "Content-Type": "application/json" },
method: "POST",
body: JSON.stringify(data)
    })
    
const res = await req.json()
if(req.ok){
        navigate("/")
      }
      else{
        seterror(res.message)

      }

    
  }
    } catch (error) {
      seterror(error.message)
      
    }


    finally{
      setdata({
  name: "",
  email: "",
  password: ""
})
      setloader(false)
    }

  }


  const handlechange = (e)=>{
    setdata({... data , [e.target.name] : e.target.value})
  }
  return (
    <main className="auth-page">

      {/* LEFT — PRODUCT VISUAL */}

      <section className="auth-visual">

        <img
          src={banner}
          alt=""
          className="auth-visual-image"
        />

        <div className="auth-visual-overlay">

          <div className="auth-brand">
            <span className="auth-brand-mark">✦</span>
            <span>Phronesis</span>
          </div>

        </div>

      </section>


      {/* RIGHT — AUTHENTICATION */}

      <section className="auth-content">

        {IsSignup ? (

          /* SIGNUP */

          <div className="auth-box">

            <div className="auth-header">

              <span className="auth-eyebrow">
                GET STARTED
              </span>

              <h1>
                Create your
                <span> Phronesis account.</span>
              </h1>

            </div>


            <form onSubmit={handleAuth} className="auth-form">

              <div className="auth-field">

                <label htmlFor="signup-name">
                  Full name
                </label>

                <input name="name"  onChange={handlechange}
                value={data.name}
                  id="signup-name"
                  type="text"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />

              </div>


              <div className="auth-field">

                <label htmlFor="signup-email">
                  Email
                </label>

                <input name="email" onChange={handlechange}
                value={data.email}
                  id="signup-email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />

              </div>


              <div className="auth-field">

                <label htmlFor="signup-password">
                  Password
                </label>

                <input name="password" onChange={handlechange}
                value={data.password}
                  id="signup-password"
                  type="password"
                  placeholder="Create a password"
                  autoComplete="new-password"
                  required
                />

                {error && (
  <p className="error-message">{error}</p>
)}


              </div>


              <button 
                type="submit"
                className="auth-submit"
              >

                {loader? (
                  <div className="loader"></div>
                ) : (
<>
                  Create account
</>
                )}
                <span>→</span>
              </button>

            </form>
            <p className="auth-switch">
              Already have an account?

              <a
                onClick={(e)=> {setIsSignup(false) ; setdata({}) ; setloader(false) ;  e.preventDefault()}}
              >
                {" "}Log in
              </a>
            </p>

          </div>

        ) : (

          /* LOGIN */

          <div className="auth-box">

            <div className="auth-header">

              <span className="auth-eyebrow">
                WELCOME BACK
              </span>

              <h1>
                Log in to
                <span> Phronesis.</span>
              </h1>

            </div>


            <form onSubmit={handleAuth} className="auth-form">

              <div className="auth-field">

                <label htmlFor="login-email">
                  Email
                </label>

                <input name="email" onChange={handlechange}
                value={data.email}
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />

              </div>


              <div className="auth-field">

                <div className="auth-password-label">

                  <label htmlFor="login-password">
                    Password
                  </label>

                  <a href="/forgot-password">
                    Forgot password?
                  </a>

                </div>

                <input name="password" onChange={handlechange}
                value={data.password}
                  id="login-password"
                  type="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

                {error && (
  <p className="error-message">{error}</p>
)}

              </div>


              <button 
                type="submit"
                className="auth-submit"
              >

                {loader? (
                  <div className="loader"></div>
                ) : (
<>
Log in
                 
</>
                )}
                <span>→</span>
              </button>

            </form>
            <p className="auth-switch">
              Don't have an account?

              <a
                href="/signup"
                onClick={(e) => {
                  e.preventDefault();
                  setIsSignup(true);
                  setdata({})
                }}
              >
                {" "}Create one
              </a>
            </p>

          </div>

        )}


        <p className="auth-legal">
          By continuing, you agree to Phronesis's{" "}
          <a href="/terms">Terms</a> and{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>

      </section>

    </main>
  );

}
export default Auth;