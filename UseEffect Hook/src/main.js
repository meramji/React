import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";

function Main() {

  const [color,setcolor]=useState("lightblue");

  useEffect(()=>{
   document.body.style.backgroundColor=color;  
  },[color]);

  return (
    <>
      <h1>Background Color Changer</h1>
      <div className="but">
        <button style={{ backgroundColor: "red" }} onClick={()=>setcolor("red")}>Red</button>
        <button style={{ backgroundColor: "blue" }} onClick={()=>setcolor("blue")}>Blue</button>
        <button style={{ backgroundColor: "yellow" }} onClick={()=>setcolor("yellow")}>Yellow </button>
        <button style={{ backgroundColor: "brown" }} onClick={()=>setcolor("brown")} >Brown</button>
        <button style={{ backgroundColor: "pink" }}  onClick={()=>setcolor("pink")}>Pink </button>
        <button style={{ backgroundColor: "green" }} onClick={()=>setcolor("green")}> Green</button>
      </div>
    </>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<Main />);