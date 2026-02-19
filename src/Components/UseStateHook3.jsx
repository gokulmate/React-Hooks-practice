import React, { useState } from 'react'

const UseStateHook3=()=> {
    const [count,increment] = useState(0);

  return (
    <>
      <h2>count :{count}
      </h2>
      <button onClick={()=>
        increment(count +1)
      }
>Increment</button>
    </>
  );
};

export default UseStateHook3;