import React from "react";
import ReactDOM from "react-dom/client";

const names = "React";
const obj = {
  age: 34,
  salary: 354001,
};

const obj2 = {
  backgroundColor: "pink",
  color: "red",
  fontSize: "40px",
};
// In js we can use html ,css and js.

//js can be written anywhere but with curlybraces.

// const element = React.createElement(
//   "h1",
//   {
//     id: "first",
//     className: "main",
//     style: { backgroundColor: "blue", fontSize: "30px", color: "pink" },
//   },
//   "Hello code !!"
// );
// const element2 = React.createElement(
//   "h1",
//   {
//     id: "second",
//     className: "main",
//     style: { backgroundColor: "red", fontSize: "30px", color: "pink" },
//   },
//   "Hello code !!"
// );

// React Element.
const newElement = (
  <>
    <h1 id="first" className="main">
      hello coding !! {names}
    </h1>
    <h2 style={obj2}>i am passionate coder {obj.age} </h2>
  </>
);

//React Function
//function based component.

function tag() {
  return <h1>aur sab badhiya !</h1>;
}

const meet = () => {
  return <h3>It is a function </h3>;
};

const newelement = tag();
const newelement2 = meet();
const newelement3 = (
  <>
    {newelement} {newelement2}{" "}
  </>
);

const Reactroot = ReactDOM.createRoot(document.getElementById("root"));

Reactroot.render(newelement3);
