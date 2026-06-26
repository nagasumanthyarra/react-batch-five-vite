
import { useEffect } from 'react'

export default function JavaFullStack() {
    useEffect(()=>{document.title="JavaFullStack"})
  return (
    <div style={{textAlign:"center"}}>
        <h2>Java Full stack</h2>
        <ol style={{textAlign:"center", display:"inline-block"}}>
            <li>Core Java</li>
            <li>Advanced Java</li>
            <li>Spring</li>
            <li>MySql</li>
            <li>JavaScript</li>
            <li>Html</li>
            <li>Css</li>
            <li>Reactjs</li>
            <li>Spring boot</li>
        </ol>
      
    </div>
  )
}
