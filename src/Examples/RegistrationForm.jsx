import { useState } from "react";
import LoginForm from "./LoginForm";
import { Link } from "react-router-dom";
export default function RegistrationForm() {
  const [Name, setName] = useState("");
  const [password, setPassword] = useState("");
  
  const handleName = (e) => {
    setName(e.target.value);
  };

  const handlePassword = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    <LoginForm name={Name} password={password}/>
  };

  return (
    <div
      style={{
        background: "linear-gradient(to right, red, blue)",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <h3
        style={{
          textAlign: "center",
          color: "white",
          marginBottom: "20px",
          fontSize: "2rem",
          fontWeight: "bold",
        }}
      >Registration Form
      </h3>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "10px",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <div style={{ marginBottom: "20px", width: "100%" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "bold",
              color: "#3a47d5",
            }}
          > Enter Username:</label>

          <input type="text" value={Name}
            onChange={handleName} required
            placeholder="Enter UserName"
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              fontSize: "1rem",
            }}
          />
        </div>

        <div style={{ marginBottom: "20px", width: "100%" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "bold",
              color: "#3a47d5",
            }}
          >
            Enter Password:
          </label>
          <input
            type="password"
            value={password}
            onChange={handlePassword}
            required
            placeholder="Enter Password"
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              fontSize: "1rem",
            }}
          />
        </div>

        <input
          type="submit"
          value="Login"
          className="btn btn-danger"
          style={{
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px",
            fontSize: "1rem",
            cursor: "pointer",
          }}
          
        />
        <Link to={"/Login"}>Login</Link>
      </form>
    </div>
  );
}
