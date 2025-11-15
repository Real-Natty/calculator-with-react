import React, { useState } from "react";
import "../index.css";

const Tabs = () => {
  const [output, setOutput] = useState("");

  const handleClick = (value) => {
    setOutput((prev) => prev + value);
  };

  const handleClear = () => {
    setOutput("");
  };

  const handleEqual = () => {
    try {
      const solution = eval(output).toString();
      setOutput(solution);
    } catch {
      setOutput("Error");
    }
  };

  return (
    <div className="body">
      <h1>
        <span className="blue"> Cal</span>
        <span className="red">c</span>
        <span className="purple">ul</span>
        <span className="green">ator</span>
      </h1>

      <p className="subHeader">
        <small>
          Using <span className="red">R</span>
          <span className="orange">E</span>
          <span className="yellow">A</span>
          <span className="green">C</span>
          <span className="blue">T</span>
        </small>
      </p>

      <div className="container">
        <div className="ctns">
          <div className="subContainer">
            <div className="inputSection">
              <input type="text" value={output} placeholder="0" disabled />
            </div>

            <div className="buttons">
              <button onClick={() => handleClick("1")}>1</button>
              <button onClick={() => handleClick("2")}>2</button>
              <button onClick={() => handleClick("3")}>3</button>
              <button onClick={() => handleClick("/")} className="symbols">
                /
              </button>

              <button onClick={() => handleClick("4")}>4</button>
              <button onClick={() => handleClick("5")}>5</button>
              <button onClick={() => handleClick("6")}>6</button>
              <button onClick={() => handleClick("*")} className="symbols">
                *
              </button>

              <button onClick={() => handleClick("7")}>7</button>
              <button onClick={() => handleClick("8")}>8</button>
              <button onClick={() => handleClick("9")}>9</button>
              <button onClick={() => handleClick("-")} className="symbols">
                -
              </button>

              <button onClick={() => handleClick("(")}>(</button>
              <button onClick={() => handleClick(")")}>)</button>

              <button onClick={() => handleClick("0")}>0</button>
              <button onClick={() => handleClick("+")} className="symbols">
                +
              </button>

              <button onClick={handleClear} className="clear">
                Clear
              </button>

              <button onClick={() => handleClick(".")}>.</button>
              <button onClick={handleEqual} className="equal">
                =
              </button>
              <button onClick={() => handleClick("%")} className="symbols">
                %
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tabs;
