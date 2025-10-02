import React, { useState, useEffect, useRef } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import Stores from "../Stores";
import Counting from "./Counting";
import Customcounter from "./Customcounter";

function App() {
  return (
    <Provider store={Stores}>
      <Counting></Counting>
      <br></br>
      <br></br>
      <br></br>
      <Customcounter></Customcounter>
    </Provider>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<App />);
