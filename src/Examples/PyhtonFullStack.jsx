import  { useEffect } from 'react';

export default function PyhtonFullStack() {
    useEffect(()=>{document.title="PyhtonFullStack"})
  return (
    <div style={{textAlign:"center"}}>
      <h2>Python Full stack</h2>
      <ol style={{textAlign:"center", display:"inline-block"}}>
        <li>Core python</li>
        <li>Advanced python</li>
        <li>Sql</li>
        <li>Html</li>
        <li>Css</li>
        <li>JavaScript</li>
        <li>Django</li>

      </ol>
    </div>
  )
}
