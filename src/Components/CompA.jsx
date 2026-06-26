import CompB from "./CompB";

export default function CompA() {
  return (
    <div style={{border:"3px solid", padding:"25px"}}>
        <h1>Component A</h1>
        <CompB name="sumanth"/>
    </div>
  )
}
