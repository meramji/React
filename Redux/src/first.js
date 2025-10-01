import React, { useState, useEffect, useRef } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import Stores from "../Stores";
import Counting from "./Counting";

function App() {
  return (
    <Provider store={Stores}>
      <Counting></Counting>
    </Provider>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<App />);
