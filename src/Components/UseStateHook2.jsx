import React, { useState } from 'react'

const UseStateHook2 = () => {
 const [name, setName] = useState("keshav");
 const [clr, setColor] = useState("green");
    return (
    <>
      <h2 style={{color:clr}}>Name:{name}
      </h2>
<button onClick={()=>{
    setName("mahesh");
  setColor("red");
}
}> change Name</button>
    </>
  );
};

export default UseStateHook2;
