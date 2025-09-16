const element = React.createElement(
  "h1",
  {
    id: "first",
    classname: "main",
    style: { backgroundColor: "blue", fontSize: "30px", color: "pink" },
  },
  "Hello code !!"
);
const element2 = React.createElement(
  "h1",
  {
    id: "second",
    classname: "main",
    style: { backgroundColor: "blue", fontSize: "30px", color: "pink" },
  },
  "Hello code !!"
);

//ReactDOM.render(element,document.getElementId("root"));

const div1 = React.createElement("div", {}, [element, element2]);

const Reactroot = ReactDOM.createRoot(document.getElementById("root"));

Reactroot.render(div1);
