import React from "react";
import { useState , useEffect, useContext } from "react";

import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar.jsx";
import Main from "./Components/Main/Main.jsx";
import Footer from "./Components/Footer/Footer.jsx";
import Auth from "./Components/Pages/auth/Auth.jsx";
import Chat from "./Components/Pages/chat/Chat.jsx";
import About from "./Components/Pages/About/About.jsx";
import MCP from "./Components/Pages/MCP/Mcp.jsx";
import EmailVerification from "./Components/Pages/auth/Email-Verification.jsx";
import { info } from "./context.jsx";
const App = () => {

 const [userName, setuserName] = useState("")
   


  useEffect(() => {
     const getProfile = async () => {
        try {
            const response = await fetch("http://localhost:8000/profile", {
                method: "GET",
                credentials: "include"
            });

            const data = await response.json();
            console.log(data)

            if(response.ok){
              setuserName(data.data)
            }
            
            

        } catch (error) {
            
        }
    };
    getProfile();
    
  }, [])
  
  return (
    <div className="app">
<info.Provider value={{userName , setuserName}}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/about" element={<About />} />
        <Route path="/mcp" element={<MCP />} />
        <Route path="/auth" element={<Auth/>} />
        <Route path="/chat" element={<Chat/>} />
        <Route path="/email-verification" element={<EmailVerification/>} />
      </Routes> 
      <Footer />
      </info.Provider>
    </div>
  );
};

export default App;