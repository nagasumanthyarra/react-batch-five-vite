import React from 'react';
import { Link } from 'react-router-dom';
import { Outlet } from 'react-router-dom';

export default function Courses() {
  return (
    <div>
        <nav
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <Link to="/" style={{ textDecoration: "none", color: "black", fontWeight: "bold" }}>
          Home
        </Link>
        <Link to="/about" style={{ textDecoration: "none", color: "black", fontWeight: "bold" }}>
          About
        </Link>
        <Link to="/contact" style={{ textDecoration: "none", color: "black", fontWeight: "bold" }}>
          Contact
        </Link>
        
      </nav>
      <h1>Courses</h1>
      <Link to="java" style={{  color: "black", fontWeight: "bold" }}>
          Java
        </Link>
        <Link to="python" style={{ color: "black", fontWeight: "bold" }}>
          Python
        </Link>
      <Outlet/>
      
    </div>
  )
}
