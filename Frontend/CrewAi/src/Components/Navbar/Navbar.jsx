import React from "react";
import "./Navbar.css";
import { useEffect , useState , useContext } from "react";

import { Link } from "react-router-dom";

import { info } from "../../context";
const Navbar = () => {
const {userName , setuserName} = useContext(info)
 
  
  return (
    <nav className="navbar">
      <a href="/" className="logo">
        <span className="logo-mark">C</span>
        <span className="logo-text">Phronesis</span>
      </a>

      <div className="nav-links">
        <Link to="/about">About</Link>
        <Link to="/mcp">MCP</Link>
        <Link to="/Chat">Chat</Link>
      </div>

  
   <div className="nav-actions">
  {userName ? (
    <Link to="/profile" className="profile-avatar">
      {userName.name.charAt(0).toUpperCase()}
    </Link>
  ) : (
    <Link to="/auth" className="signup-btn">
      Get started
    </Link>
  )}
</div>
    </nav>
  );
};

export default Navbar;