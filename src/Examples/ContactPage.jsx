import { useEffect } from "react";
import { Link } from "react-router-dom";


export default function ContactPage() {
    useEffect(()=>{
        document.title="Contactpage"
    })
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
      <h1>Contact Us</h1>
      <p>We'd love to hear from you! Please feel free to reach out to us using the contact information</p>
      <p>below:</p>
      <p><strong>Email:</strong>✉️Info@ameerpettechnologies.com</p>
      <p><strong>phonez:</strong>📞9119556789|7306021113</p>
      <p><strong>Address:</strong>123 Main Street,City,Country</p>
    </div>
  )
}
