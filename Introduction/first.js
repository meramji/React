// const header1 = document.createElement("h1");
// header1.innerText = "hello sb badaiya hai!";
// header1.style.background = "pink";
// header1.style.fontSize = "30px";
// header1.style.color = "green";

// const header2 = document.createElement("h2");
// header2.innerText = "kaise ho sb log !";
// header2.style.background = "blue";
// header2.style.fontSize = "30px";
// header2.style.color = "yellow";

// const root = document.querySelector("#root");
// root.append(header1);
// root.append(header2);

const React = {
  createElement: function (tag, styles, children) {
    const element = document.createElement(tag);

    if (typeof children === "object") {
      for (let val of children) element.append(val);
    } else {
      element.innerText = children;
    }
    for (let key in styles) {
      element.style[key] = styles[key];
    }
    return element;
  },
};

const header1 = React.createElement(
  "h1",
  { fontSize: "30px", backgroundColor: "red", color: "black" },
  "hello sb badiya"
);
const header2 = React.createElement(
  "h2",
  { fontSize: "25px", backgroundColor: "blue", color: "red" },
  "kaise ho ap sb log"
);

const li1 = React.createElement("li", {}, "HTML");
const li2 = React.createElement("li", {}, "TYPESRIPT");
const li3 = React.createElement("li", {}, "MongoDB");

const ul = React.createElement(
  "ul",
  {
    fontSize: "25px",
    backgroundColor: "blue",
    color: "red",
  },
  [li1, li2, li3]
);
const ReactDOM = {
  render: function (element, root) {
    root.append(element);
  },
};

ReactDOM.render(header1, document.querySelector("#root"));
ReactDOM.render(header2, document.querySelector("#root"));
ReactDOM.render(ul, document.querySelector("#root"));
