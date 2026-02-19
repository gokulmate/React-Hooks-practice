import React, { useState } from 'react'


const UseStateHook1 = () =>{
    const  [data, setdata] =useState("Gokul");
    console.log(data);


  return ( <>
  <center>
    <h2>Name:{data}</h2>

  <button onClick={()=>{
    setdata("Shreya");
  }} 
  >Change data</button>
  </center>
  </>
  );
};

export default UseStateHook1;
