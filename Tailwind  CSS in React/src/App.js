import React, { useState, useEffect, useRef } from "react";
import ReactDOM from "react-dom/client";

function App() {
  return (
    <div className="max-w-sm overflow-hidden bg-blue-300 shadow-lg p-4 mt-4">
      <div>
        <img  className="w-full h-48 object-cover rounded-2xl" src="https://images.unsplash.com/photo-1586165368502-1bad197a6461?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2hlc3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600" ></img>
      </div>
      <div className="mt-2 font-bold text-2xl">
        <h1>Biography</h1>
      </div>
      <div className="text-gray-700 mt-3">
        <p>I am a coder </p>
      </div>
      
      <div className="mt-2 flex justify-center">
        <button className="bg-white p-1 rounded-2xl">Know more </button>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<App />);