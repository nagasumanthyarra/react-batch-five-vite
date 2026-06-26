// import React from 'react'

// export default function CompD(props) {
//   return (
//     <div style={{border:"3px solid", padding:"25px"}}>
//         <h1>Component D</h1>
//         <p>My name is: {props.name}</p>
//     </div>
//   )
// }

import { mycontext } from '../App';
import { useContext } from 'react';

// export default function CompD() {
//   return (
//     <div>
//       <mycontext.Consumer>
//         {(msg)=>{
//           return(
//             <>
//             <h3>{msg}</h3>
//             </>
//           )
//         }}
//       </mycontext.Consumer>
//     </div>
//   )
// }


export default function CompD() {
  const name=useContext(mycontext);
  return (
    <div>
      <h1>{name}</h1>
    </div>
  )
}
