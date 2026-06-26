import { useEffect } from "react"
import { Link } from "react-router-dom"

export default function AboutPage() {
    useEffect(()=>{document.title="Aboutpage"})
  return (
    <div>
        <nav
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          fontFamily: "Arial, sans-serif",
        }}>
        <Link to="/" style={{  color: "black", fontWeight: "bold" }}>
          Home
        </Link>
        <Link to="/about" style={{  color: "black", fontWeight: "bold" }}>
          About
        </Link>
        <Link to="/contact" style={{  color: "black", fontWeight: "bold" }}>
          Contact
        </Link>
      </nav>
      <h1>This is About Page</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, sit.</p>
    </div>
  )
}
