

// export default function HomePage() {
//   return (
//     <>
//       <h1 style={{display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         height: "100vh",
//         background: "linear-gradient(90deg, #00d2ff, #3a47d5)",
//         color: "white",
//         fontFamily: "Arial, sans-serif",


        
//         }}>Thanks you for Registration 🥂🎂🎂🤷‍♀️🍷</h1>
//     </>
//   )
// }


import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  useEffect(()=>{
    document.title="HomePage"
})
  return (
    <div
      style={{
        backgroundColor: "white",
        color: "black",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
        padding: "10px",
  
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "purple",
          color: "white",
          textAlign: "center",
          fontFamily: "Arial, sans-serif",
          borderRadius: "10px",
          width: "100%",
          margin: "0 auto"
          
        }}
      >
        <nav
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          fontFamily: "Arial, sans-serif",
        }}
      >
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
        
        <h1 style={{ fontSize: "2rem", marginBottom: "10px" }}>
          Welcome to Ameerpet Technologies
        </h1>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "20px" }}>
          100% Coding Guarantee
        </h2>
        <p>
          Ameerpet Technologies is a leading IT institute providing
          comprehensive training in various technologies both online and
          offline.
        </p>
        <h3>We Offer You the Following Courses</h3>
        <ul
          style={{
            listStyle: "disc",
            margin: "0 auto",
            padding: 0,
            width: "fit-content",
            textAlign: "left",
          }}
        >
          <li>Java Full Stack</li>
          <li>.Net Full Stack</li>
          <li>Python Full Stack</li>
        </ul>
        <p>For more info,</p>
        <a href="/course" > Check out courses</a>

        <p style={{margin:"0px"}}>
          Whether you prefer learning online or attending classes in person, we
          have flexible options to suit your needs. Join us and embark on your
          journey to becoming a skilled Full Stack Developer!
        </p>
      </div>
    </div>
  );
}
