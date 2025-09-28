import globalcontext from "./Global.js";
import { useContext } from "react";

function Second() {
  const { count, setcount } = useContext(globalcontext);

  return (
    <>
      <h1>hello hello ! {count} </h1>
    </>
  );
}

export default Second;
