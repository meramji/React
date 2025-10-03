import React, { useState, useEffect, useRef } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import Header from "./Header.js";
import Card from "./Card.js";
import { Provider } from "react-redux";
import stores from "./Stored.js";

function App() {
  return (
    <Provider store={stores}>
      <Header></Header>
      <Card></Card>
    </Provider>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<App />);
