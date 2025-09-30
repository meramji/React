import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import Home from "./Home.js";
import Contact from "./Contact.js";
import Dashboard from "./Dashboard";
import Details from "./Details.js";
import Zero from "./Zero.js";
import Hi from "./Hi.js";
import Hello from "./Hello.js";
import Github from "./Github.js";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home </Link>
        <Link to="/Contact">Contact</Link>
        <Link to="/Dashboard">Dashboard</Link>
        <Link to="/Details">Details</Link>
        <Link to="/Github/:name">Github</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/Contact" element={<Contact></Contact>}></Route>
        <Route path="/Dashboard" element={<Dashboard></Dashboard>}></Route>
        <Route path="/Details" element={<Details></Details>}>
          <Route index element={<Zero></Zero>}></Route>
          <Route path="Hello" element={<Hello></Hello>}></Route>
          <Route path="Hi" element={<Hi></Hi>}></Route>
        </Route>
        <Route path="/Github/:name" element={<Github></Github>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

const Root = ReactDOM.createRoot(document.getElementById("root"));
Root.render(<App />);
