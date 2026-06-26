// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'



// import ToDoList from "./AllHooks/ToDoList";
// function App() {

//   return (
//     <>
//     <ToDoList/>
//     </>
//   )
// }
// export default App;

// import React from 'react';
// import CompA from './Components/CompA';


// export default function App() {
//   return (
//     <div >
//       <CompA />
//     </div>
//   )
// }


// use context
// import { createContext } from "react";
// import CompD from "./Components/CompD";

// const mycontext=createContext();

// export default function App() {
//   return (
//     <div>
//       <mycontext.Provider value={"Sumanth"}>
//         <CompD/>
//       </mycontext.Provider>
//     </div>
//   )
// }
// export{mycontext};

//react-router-dom

// import {BrowserRouter,Routes,Route} from 'react-router-dom';
// import Home from './AllHooks/Home';
// import About from './AllHooks/About';
// import Contact from './AllHooks/Contact';
// import AllLinks from './AllHooks/AllLinks';

// export default function App() {
//   return (
//     <div>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<Home/>}/>
//           <Route path="/contact" element={<Contact/>}/>
//           <Route path="/about" element={<About/>}/>
//           <Route path="/alllink" element={<AllLinks/>}/>
//         </Routes>
//       </BrowserRouter>
//     </div>
//   )
// }

// import RegistrationForm from "./Examples/RegistrationForm";

// export default function App() {
//   return (
//     <>
//       <RegistrationForm/>
//     </>
//   )
// }

// import {BrowserRouter,Routes,Route, Link} from 'react-router-dom';

// import RegistrationForm from './Examples/RegistrationForm';
// import LoginForm from './Examples/LoginForm';
// import HomePage from './Examples/HomePage';


// export default function App() {
//   return (
//     <div>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<RegistrationForm/>} />
//           <Route path="/Login" element={<LoginForm/>}/>
//           <Route path="/Home" element={<HomePage/>} />
//         </Routes>
//       </BrowserRouter>
      
//     </div>
//   )
// }

// import HomePage from './Examples/HomePage';
// import AboutPage from './Examples/AboutPage';
// import ContactPage from './Examples/ContactPage';
// import Errorpage from './Examples/Errorpage';
// import JavaFullStack from './Examples/JavaFullStack';
// import PyhtonFullStack from './Examples/PyhtonFullStack';
// import Courses from './Examples/Courses';

// export default function App() {
//   return (
//     <div>

//       <BrowserRouter>
//       <Routes>
//        <Route path='/' element={<HomePage/>}/>
//        <Route path='/About' element={<AboutPage/>} />
//         <Route path='/contact' element={<ContactPage/>} />
        
//         <Route path='/course' element={<Courses/>}>
//           <Route path='java' element={<JavaFullStack/>}/>
//           <Route path='python' element={<PyhtonFullStack/>}/>
//         </Route>
//         <Route path="*" element={<Errorpage/>}/>
//       </Routes>
//       </BrowserRouter>
      
//     </div>
//   )
// }



// import Home from './ReactRouterHooks/Home';


// export default function App() {
//   return (
//     <div>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<Home/>}/>
//         </Routes>
//       </BrowserRouter>
//     </div>
//   )
// }

import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from './AllHooks/Home';
import About from './AllHooks/About';
import Contact from './AllHooks/Contact';
import AllLinks from './AllHooks/AllLinks';

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/alllink" element={<AllLinks/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

