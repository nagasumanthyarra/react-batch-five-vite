// import { Link } from "react-router-dom";



// export default function AllLinks() {
//   return (
//     <div>
//         <Link to="/">Home</Link>
//         <Link to="/about">about</Link>
//         <Link to="/contact">contact</Link>
//     </div>
//   )
// }


import { NavLink } from "react-router-dom";
export default function AllLinks() {
  return (
    <div>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/About">About</NavLink>
      <NavLink to="/Contact">Contact</NavLink>
      
    </div>
  )
}
