import React, { useState } from "react";
import { Link } from "react-router-dom";
export default function LoginForm() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  

  const handleSubmit = (e) => {
    e.preventDefault();

  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(45deg, red, yellow, green)",
        padding: "20px",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          maxWidth: "400px",
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
        }}
      >
        <h3
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#3a47d5",
            fontSize: "1.8rem",
            fontWeight: "bold",
          }}
        >
          Login Form
        </h3>
        <label
          style={{
            marginBottom: "10px",
            fontSize: "1rem",
            color: "#3a47d5",
            fontWeight: "bold",
          }}
        >
          Enter Username:
        </label>
        <input
          type="text"
          placeholder="Enter UserName"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{
            marginBottom: "20px",
            padding: "10px",
            fontSize: "1rem",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        />
        <label
          style={{
            marginBottom: "10px",
            fontSize: "1rem",
            color: "#3a47d5",
            fontWeight: "bold",
          }}
        >
        Enter Password:
        </label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            marginBottom: "20px",
            padding: "10px",
            fontSize: "1rem",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#3a47d5",
            color: "white",
            fontSize: "1rem",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Login
        </button>
        <Link style={{textAlign:"center"}} to={"/Home"}>Home</Link>
        
      </form>
      
    </div>
  );
}
