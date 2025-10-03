import { useSelector } from "react-redux";

function Header() {
  const count = useSelector((state) => state.Slice2.count);

  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "30px" }}>
      <h1>Swiggy</h1>
      <h2>Cart:({count}) </h2>
    </div>
  );
}

export default Header;