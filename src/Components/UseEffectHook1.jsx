import React, { useEffect, useState } from 'react'

const UseEffectHook1=()=>{
    function demo(){
        console.log("useEffect hook is called");
    }
    const [count,setCount] =useState(0);
    const [nm,setName] = useState("");
    useEffect(demo);
    useEffect(demo,[]);
    useEffect(() =>{
        alert("the name has been changed");
    },[nm]);

    useEffect(() =>{
        alert("the count has been changed");
    },[count]);
  return (
    <>
      <h2>count:{count}</h2>
      <button onClick={() =>{
        setCount(count +1);
      }}
      >
        Increment
      </button>
      <hr/>
      <h2>Name:{nm}</h2>
      <button onClick={() =>{
        setName("shailesh")
      }}
      > Change name</button>
    </>
  )
}

export default UseEffectHook1
