import React, { useState, useEffect, useRef } from "react";
import ReactDOM from "react-dom/client";
import Stores from "./Store";
import { Provider } from "react-redux";
import Coincreate from "./Coincreate";


function App() {
  return <Provider store={Stores}>
    <Coincreate></Coincreate>
  </Provider>;
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<App />);
