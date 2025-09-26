import React, { useState, useEffect, useMemo } from "react";
import ReactDOM from "react-dom/client";

function App() {
  const [count, setcount] = useState(0);
  const [number, setnumber] = useState("");

  function Fibbonbaci(n) {
    if (n <= 1) return n;
    return Fibbonbaci(n - 1) + Fibbonbaci(n - 2);
  }

  const result = useMemo(() => Fibbonbaci(Number(number)), [number]);

  return (
    <div className="counter">
      <h1>Count is :{count}</h1>
      <br></br>
      <div className="but">
        <button onClick={() => setcount(count + 1)}>Increment</button>
        <button onClick={() => setcount(count - 1)}>Decrement</button>
      </div>
      <div id="box">
        <h1>Fibbonbaci Number is : {result} </h1>
        <input
          type="number"
          value={number}
          onChange={(e) => setnumber(e.target.value)}
        ></input>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<App />);
