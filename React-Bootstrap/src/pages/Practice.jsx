import React, { useState } from 'react'
import { Button } from 'react-bootstrap'

const Practice = () => {
    const [count, setCount] = useState(0);
    const [show, setShow] = useState(true);
  return (
    <div>
        <h1>Counter App (useState)</h1>
        <h2>Counter : {count}</h2>
      <Button onClick={() => setCount(count + 1)}>+</Button>
      <Button onClick={() => setCount(count-1)}>-</Button>

<hr />
<h3>Show / Hide Text</h3>
      <Button onClick={()=> setShow(!show)}>{show ? "hide" : "show"}Text</Button>
      {show && <p>This is show text!</p>}
    </div>
  )
}

export default Practice
