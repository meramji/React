import React, { useState, useEffect, useRef } from "react";
import ReactDOM from "react-dom/client";

function Stopwatch() {
  const [time, settime] = useState(0);
  const [isrunning, setisrunning] = useState(false);
  const intervalref = useRef(null);

  function Start() {
    if (!isrunning)
      intervalref.current = setInterval(() => {
        settime((prev) => prev + 1);
      }, 1000);
    setisrunning(true);
  }

  function Stop() {
    if (isrunning) clearInterval(intervalref.current);
    intervalref.current = null;
    setisrunning(false);
  }

  function Reset() {
    clearInterval(intervalref.current);
    intervalref.current = null;
    settime(0);
  }

  return (
    <>
      <h1> Stopwatch is :{time}</h1>
      <button onClick={Start}>Start</button>
      <br></br>
      <br></br>

      <button onClick={Stop}>Stop</button>
      <br></br>
      <br></br>
      <button onClick={Reset}>Reset</button>
      <br></br>
    </>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<Stopwatch />);
