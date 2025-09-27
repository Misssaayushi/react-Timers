import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

function Timer({id,fxn}) {
  
  const [seconds,setSeconds] = useState(0);
  
  useEffect(()=>
  {
    const interval=setInterval(()=>
    {
      setSeconds((prev)=>prev+1);
    },1000)

    return() => {
      clearInterval(interval);
    }
  },[])
 
  
  return (
    <div
    style={{
      margin:"20px",
      padding:"10px",
      border:"2px solid white"
    }}
    >
      Timer {id} : {seconds} second(s)
      <button onClick={()=>fxn(id)}>Remove Timer</button>  {/* State lifting */}
     
    </div>
  )
}

export default Timer
