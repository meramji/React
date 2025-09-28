import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import Increment from "./Increment";
import Decrement from "./Decrement.js";

function App() {
  const [count, setcount] = useState(0);

  return (
    <>
      <h1> Parent Counter is: {count} </h1>
      <Increment counts={count} setcounts={setcount} />
      <Decrement counts={count} setcounts={setcount} />
    </>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<App />);
