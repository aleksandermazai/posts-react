import React, { useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(0)

    function inscrement(){
      setCount(count + 1)
    }

    function descrement(){
      setCount(count - 1)
    }

    return (
        <div>
            <h1>{count}</h1>
            <button onClick={inscrement}>in</button>
            <button onClick={descrement}>de</button>
        </div>
    )
 }

 export default Counter;