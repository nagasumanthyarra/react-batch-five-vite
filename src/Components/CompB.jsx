import React from 'react';
import CompC from './CompC';

export default function CompB(props) {
  return (
    <div style={{border:"3px solid", padding:"25px"}}>
        <h1>Component B</h1>
      <CompC name={props.name}/>
    </div>
  )
}
