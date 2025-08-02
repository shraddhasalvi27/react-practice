import { useState } from 'react'
import './App.css'

function App (){
  
  return(
   <>
      <ToggleMessage/>
      <ToggleMessage/>
      <ToggleMessage/>
    
   </>
  )
}

const ToggleMessage = ()=>{
  const [count,setcount] = useState(0);
   console.log("re-render");
  const increase = ()=>{
    setcount(count+1);
  }
  return(
    <>
    <button onClick={increase}>Increase</button>
    <p>{count}</p>
    </>
  )
}

export default App
