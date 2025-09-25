import React, { useCallback, useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import Header from "./Components/Header.js";
import Body from "./Components/Body.js";

function GithubProfile() {
  return (
    <>
      <Header />
      <Body />
    </>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<GithubProfile />);
