import React, { useState } from 'react'

const UseStateHook4 = () => {
  const [data,setData] = useState({
    name: "gokul",
    phone: "8025646389",
    email: "gokulmate@gmail.com",
  });
  return (
    <>
    <h2> Name:{data.name} </h2>
    <h2>phone:{data.phone}</h2>
    <h2>email id:{data.email}</h2>
  <button onClick={()=>
  {
    setData({
      name:"keshav",
      phone:"8568649956",
      email:"keshav@gmail.com",
    });
  }}
  >Add student data</button>  
    </>
  );
};

export default UseStateHook4;
