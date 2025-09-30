// Counter.js
import { useState } from "react";
import "./App.css";

export default function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => setCount(count - 1);
  const handleReset = () => setCount(0);

  return (
    <div className="counter-box">
      <h2 className="counter-header">Count: {count}</h2>

      <div style={{ width: "100%" }}>
        <button className="ibut" onClick={handleIncrement}>
          Increment
        </button>
        <button className="dbut" onClick={handleDecrement}>
          Decrement
        </button>
        <button className="rbut" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
}
