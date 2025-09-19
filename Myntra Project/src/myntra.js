import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Cards from "./components/card.js";
import Footer from "./components/footer.js";
import Header from "./components/Header.js";
import arr from "./utils/dummy.js";

function App() {
  let [A, setA] = useState(arr);

  function Sortarray() {
    A.sort((a, b) => a.price - b.price);
    setA([...A]);
  }

  function priceabove499() {
    const B = arr.filter((value) => value.price > 499);
    setA(B);
  }

  return (
    <>
      <Header />
      <div className="box">
        <button onClick={Sortarray} id="button">
          Sort by Price
        </button>
        <button onClick={priceabove499} id="button2">
          Price Above 499
        </button>
      </div>
      <div
        className="middle"
        style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}
      >
        {/* <Cards cloth="T-Shirts" offer="20-40% off" />
      <Cards cloth="Suits" offer="70-80% off" />
      <Cards cloth="Dhoti Kurta" offer="20-30% 0ff" />
      <Cards cloth="Jackets" offer="50-70% off" />
      <Cards cloth="Jeans" offer="70-80% off" />
      <Cards cloth="Skirts" offer="20-40% off" />
      <Cards cloth="Shoes" offer="10-40% off" />
      <Cards cloth="Loffer" offer="20-40% off" /> */}
        {A.map((value, index) => (
          <Cards
            key={index}
            cloth={value.cloth}
            offer={value.offer}
            price={value.price}
          />
        ))}
      </div>
      <Footer />
    </>
  );
}

const Root = ReactDOM.createRoot(document.getElementById("root"));
Root.render(<App />);
