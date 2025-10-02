import { useState } from "react";
import { useDispatch } from "react-redux";
import { Customincreaser } from "../Slice1/";

function Customcounter() {
  const [number, setNumber] = useState("");
  const dispatch = useDispatch();

  function handleclick() {
    dispatch(Customincreaser(Number(number)));
    setNumber("");
  }

  return (
    <>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      ></input>
      <button onClick={handleclick}>Submit</button>
    </>
  );
}

export default Customcounter;
