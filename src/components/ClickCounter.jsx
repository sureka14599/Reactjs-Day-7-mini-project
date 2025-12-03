import React, { useState } from 'react';

const ClickCounter = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h3>Mini Project 1: Click Counter 🖱️</h3>
      <p>Current Count: <strong>{count}</strong></p>
      <button onClick={handleClick}>
        Click Me!
      </button>
    </div>
  );
};

export default ClickCounter;