// import React from 'react'

import { useState } from "react";
import './ToDolist.css'
export default function ToDoList() {
    const[state,setState]=useState("");
    const [tasks,setTask]=useState([]);
    let handdleSubmit=(e)=>{
        e.preventDefault();
        setTask([...tasks,state]);
        setState("");
    };
    let handleDelete=(index)=>{
        let newArr=tasks.filter((cv,i)=> i!==index);
        setTask(newArr);
    };
  return (
    <div className="todo-app">
        <h3>Enter the tasks to complete</h3>
        <form onSubmit={handdleSubmit}>
            <input type="text" 
            value={state} onChange={(e)=>setState(e.target.value)}
            placeholder="Enter the tasks"/><br/>
            <input type="submit" value="ADD Tasks" />
        </form>

        <div>
            {tasks.length>0 && (<>
            <h1>Task to be completed</h1>
            <ol>
                {tasks.map((cv,index)=>{
                    return <li key={index}>{cv} 
                    <button className="btn btn-danger" onClick={()=>handleDelete(index)}>Task Completed</button></li>
                })}
            </ol></>)}
        </div>
    </div>
  )
}
