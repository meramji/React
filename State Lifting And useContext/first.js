import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import Second from "./second.js";
import globalcontext from "./Global.js";
import { useContext } from "react";

function App() {
  const [count, setcount] = useState(0);

  return (
    <>
      <globalcontext.Provider value={{ count, setcount }}>
        <h1> hello kaise ho </h1>
        <Second />
      </globalcontext.Provider>
    </>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<App />);
