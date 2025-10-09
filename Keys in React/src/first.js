import React, { useState, useEffect, useRef } from "react";
import ReactDOM from "react-dom/client";
import Add from "./Add";

function App() {
  const [language, setlanguage] = useState(["Typescript", "Java", "Javacript"]);

  function handleclick (){
    setlanguage(["C++",...language]);
  }

  return (
    <>
      <div>
        {language.map((value, index) => (
          <Add key={value} value={value}></Add>
        ))}
      </div>
      <br></br>
      <br></br>
      <br></br>
      <button onClick={handleclick}>Add Language</button>
    </>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<App />);
