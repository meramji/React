import React, { useCallback, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";

function Passwordgenrator() {
  const [password, setpassword] = useState("");
  const [length, setlength] = useState(10);
  const [numberchanged, setnumberchanged] = useState(false);
  const [charchanged, setcharchanged] = useState(false);

  const generatepassword = useCallback(() => {
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (numberchanged) str += "0123456789";
    if (charchanged) str += "{}`()!@#$%^&*,<>";

    let pass = "";

    for (let i = 0; i < length; i++) {
      pass += str[Math.floor(Math.random() * str.length)];
    }

    setpassword(pass);
  }, [length, numberchanged, charchanged]);

  useEffect(() => {
    generatepassword();
  }, [length, numberchanged, charchanged]);

  return (
    <>
      <div>
        <h1 style={{ color: "white" }}>Passwords Made Strong, Effortlessly!</h1>
      </div>
      <div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 2048 2048"
          width="100" // new width
          height="100" // new height
          style={{ enableBackground: "new 0 0 2048 2048" }}
          xmlSpace="preserve"
        >
          <path
            style={{ fill: "#cfd8dd" }}
            d="M1303.413 1025.017V663.449c0-153.889-125.904-281.803-279.793-281.597-153.895.206-279.033 125.47-279.033 279.412v82.191c0 34.753-28.173 62.926-62.926 62.926s-62.926-28.173-62.926-62.926v-82.191c0-54.682 10.724-107.763 31.873-157.766 20.415-48.266 49.627-91.6 86.825-128.799 37.2-37.199 80.534-66.411 128.799-86.825C916.236 266.724 969.316 256 1023.999 256c54.683 0 107.763 10.724 157.767 31.874 48.265 20.414 91.6 49.627 128.799 86.825 37.198 37.198 66.41 80.532 86.826 128.799 21.15 50.003 31.874 103.082 31.874 157.766v363.752h-125.852z"
          />
          <path
            style={{ fill: "#f7e07f" }}
            d="M1553.511 1792H494.489c-22.091 0-40-17.909-40-40V961.791c0-22.091 17.909-40 40-40h1059.022c22.091 0 40 17.909 40 40V1752c0 22.091-17.908 40-40 40z"
          />
          <g>
            <path
              style={{ fill: "#ebcd6d" }}
              d="M1077.454 1377.325v172.107H970.546v-172.107c-35.556-19.074-59.728-56.609-59.728-99.783 0-62.511 50.671-113.182 113.182-113.182s113.182 50.671 113.182 113.182c0 43.173-24.172 80.709-59.728 99.783z"
            />
          </g>
        </svg>
      </div>
      <h1>
        Password:
        <br /> {password}{" "}
      </h1>
      <div>
        <input
          type="range"
          min={5}
          max={30}
          value={length}
          onChange={(e) => setlength(e.target.value)}
        ></input>

        <label>Length is: {length}</label>
        <br></br>
        <br></br>

        <input
          type="checkbox"
          defaultChecked={numberchanged}
          onChange={() => setnumberchanged(!numberchanged)}
        ></input>
        <label>Number</label>
        <br></br>
        <br></br>

        <input
          type="checkbox"
          defaultChecked={charchanged}
          onChange={() => setcharchanged(!charchanged)}
        ></input>
        <label> Special Character</label>
      </div>
    </>
  );
}

const Root = ReactDOM.createRoot(document.getElementById("root"));
Root.render(<Passwordgenrator />);
