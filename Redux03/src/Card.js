import { useState } from "react";
import Foodcart from "./Foodcart";

const fooditems = [
  { id: 1, food: "pizza", Price: "200" },
  { id: 2, food: "Pasta", Price: "300" },
  { id: 3, food: "Dal", Price: "900" },
  { id: 5, food: "Rice", Price: "260" },
  { id: 6, food: "PavBhaji", Price: "170" },
  { id: 7, food: "Noodles", Price: "300" },
  { id: 8, food: "Lassi", Price: "500" },
  { id: 9, food: "Paneer", Price: "600" },
  { id: 10, food: "DalMakhani", Price: "800" },
];

function Card() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "110px",
      }}
    >
      {fooditems.map((value) => {
        return (
          <div key={value.id}>
            <Foodcart value={value}></Foodcart>
          </div>
        );
      })}
    </div>
  );
}

export default Card;
