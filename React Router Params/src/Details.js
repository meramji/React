import { Outlet, Link } from "react-router";

function Details() {
  return (
    <>
      <nav>
        <Link to="/details">Details</Link>
        <Link to="Hello">Hello</Link>
        <Link to="Hi">Hi</Link>
      </nav>
      
      <h1>welcome to Details Page!!</h1>
      <Outlet />
    </>
  );
}

export default Details;
