import { useDispatch, useSelector } from "react-redux";
import { Fetchdata } from "./Slicer1";
import { useEffect } from "react";
import Coincard from "./Coincard";

function Coincreate() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.Slice1);

  useEffect(() => {
    dispatch(Fetchdata(20));
  }, []);

  if (loading) {
    return <h1>Data is loading</h1>;
  }
  if (error) {
    return <h1> An Error has Occured</h1>;
  }
  return (
    <div className="main">
  <h1>Cryptocurrency Dashboard</h1>
  <p>Live cryptocurrency prices and market data</p>
  <div className="coin-grid">
    {data.map((value) => (
      <Coincard key={value.id} coin={value} />
    ))}
  </div>
</div>

  );
}

export default Coincreate;
