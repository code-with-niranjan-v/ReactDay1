import { useState } from "react";

export const Counter = () => {
  let [count, setCount] = useState(0);

  const increase = () => {
    setCount(count++);
  };

  const decrease = () => {
    setCount(count--);
  };

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={increase}>increase count</button>
      <button onClick={decrease}>decrease count</button>
    </div>
  );
};
