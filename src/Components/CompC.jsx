import React from 'react'
import CompD from './CompD'

export default function CompC(props) {
  return (
    <div style={{border:"3px solid", padding:"25px"}}>
        <h1>Component C</h1>
      <CompD name={props.name}/>
    </div>
  )
}
