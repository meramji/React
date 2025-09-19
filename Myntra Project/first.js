import React from "react";
import ReactDOM from "react-dom/client";

const element1 = <h1>Hello coders !!</h1>;
let obj = {
  name: "ramji",
  age: 24,
};

// let arr=[10,20,"yellow",50];

function Greet(props) {
  //props will be object take comes from argument of greet call.
  return (
    <h1>
      hello {props.name} {props.age}
    </h1>
  );
}

let element2 = <Greet name="ram" city="gujarat" age="23" />; // <Greet/> this is calling function made by user .
const Root = ReactDOM.createRoot(document.getElementById("root"));
Root.render(element2);
