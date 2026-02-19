import React, { useEffect, useState} from 'react'

const UseEffectHook2=() =>{
const [count,setCount] = useState(0);
//setTimeout(() => {
  //  alert("settimout Trigger");
//}, 2000);

useEffect(() =>{
  setTimeout(()=>{
        alert("setimeout Triggard");
},1000);
    },[]);

  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={()=>{
        setCount(count +1);
      }}
      >change count</button>
    </>
  );
};

export default UseEffectHook2;
