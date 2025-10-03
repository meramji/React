import { useState } from "react";
import { additems, removeitems } from "./Slice2";
import { useDispatch } from "react-redux";

function Foodcart({ value }) {
  const [Incart, setIncart] = useState(false);
  const dispatch = useDispatch();

  function handleclick() {
    if (Incart) {
      dispatch(removeitems());
      setIncart(false);
    } else {
      dispatch(additems());
      setIncart(true);
    }
  }

  return (
    <>
      <h1>{value.food}</h1>
      <h2>{value.Price} </h2>
      <button onClick={handleclick}>{Incart ? "Remove" : "Add"}</button>
    </>
  );
}

export default Foodcart;
