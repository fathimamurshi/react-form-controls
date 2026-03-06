import React, { useRef } from 'react'

const Counter = () => {
  let count =0;
  const increase=()=>{
     count+1
  }
  
  return (
    <>
  <button onClick={increase}> click me</button>
    </>
  )
}

export default Counter