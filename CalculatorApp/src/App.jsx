import { useState, useEffect, useRef } from "react";
import calcLogo from "./assets/calculator_9529014.png";
import deleteLogo from "./assets/delete.png";
import "./App.css";

function App() {
  const [result, setResult] = useState();
  const [enter, setEnter] = useState(false);
  const [oprSymbol, setOprSymbol] = useState([]);
  const [currentNum, setCurrentNum] = useState("");
  const [numbers, setNumbers] = useState([]);
  const mainContRef = useRef(null);

  const handleChange = (value) => {
    if (value === "." && currentNum.includes(".")) {
      alert("Can't put a decimal, must be a number!");
      return;
    }
    if (result != undefined) {
      setEnter(false);
      setNumbers([]);
      setResult(undefined);
      setOprSymbol([]);
      setCurrentNum(String(result) + value);
      return;
    }
    setCurrentNum((prevNum) => prevNum + value);
  };
  //handling operators function
  const handleOperator = (operator) => {
    if (!currentNum) {
      alert("Please enter a number first");
      return;
    }

    if (result != undefined) {
      setEnter(false);
      setNumbers([result]);
      setOprSymbol([operator]);
      setResult(undefined);
      setCurrentNum("");
    } else if (currentNum) {
      setNumbers([...numbers, parseFloat(currentNum)]);
      setOprSymbol([...oprSymbol, operator]);
      setCurrentNum("");
    }
  };

  //clearing display function
  const clearDisplay = () => {
    setNumbers([]);
    setResult();
    setOprSymbol([]);
    setEnter(false);
    setCurrentNum("");
  };

  //calculation handling function
  const handleCalc = () => {
    if (!currentNum || currentNum.trim() === "") {
      alert("Please enter a number");
      return;
    }
    const allNumbers = [...numbers, parseFloat(currentNum)];
    setEnter(true);
    let res = allNumbers[0];
    for (let i = 0; i < oprSymbol.length; i++) {
      if (oprSymbol[i] === "+") {
        res += allNumbers[i + 1];
      } else if (oprSymbol[i] === "-") {
        res -= allNumbers[i + 1];
      } else if (oprSymbol[i] === "*") {
        res *= allNumbers[i + 1];
      } else if (oprSymbol[i] === "/") {
        if (allNumbers[i + 1] === 0) {
          alert("number must be greater than zero!!");
          return;
        }
        res /= allNumbers[i + 1];
      }
    }
    setResult(res);
    setCurrentNum(String(res));
  };

  //delete function
  const handleDelete = () => {
    if (currentNum === "") {
      if (oprSymbol.length > 0) {
        setOprSymbol((prev) => prev.slice(0, -1));
        if (numbers.length > 0) {
          const restoredNum = numbers[numbers.length - 1];
          setCurrentNum(String(restoredNum));
          setNumbers((prev) => prev.slice(0, -1));
        }
      }
    } else {
      let del = currentNum.slice(0, -1);
      setCurrentNum(del);

      if (enter) {
        if (del === "") {
          setResult(undefined);
          setEnter(false);
          setNumbers([]);
          setOprSymbol([]);
        } else {
          setResult(parseFloat(del));
        }
      }
    }
  };

  // Auto-focus on mount
  useEffect(() => {
    if (mainContRef.current) {
      mainContRef.current.focus();
    }
  }, []);

  return (
    <>
      <div
        ref={mainContRef}
        className="mainCont"
        tabIndex={0} // Makes div focusable
        onKeyDown={(e) => {
          // Handle Enter key
          if (e.key === "Enter") {
            e.preventDefault();
            handleCalc();
            return;
          }

          // Handle all numbers 0-9 in one check
          if (e.key >= "0" && e.key <= "9") {
            handleChange(e.key);
            return;
          }

          // Handle operators
          if (["+", "-", "*", "/"].includes(e.key)) {
            e.preventDefault();
            handleOperator(e.key);
            return;
          }
          if (e.key === "Backspace") {
            e.preventDefault();
            handleDelete();
            return;
          }
          if (e.key === ".") {
            e.preventDefault();
            handleChange(e.key);
            return;
          }
        }}
      >
        <nav className="navbar">
          <img
            src={calcLogo}
            alt="claculator logo"
            width={30}
            height={30}
          ></img>
          <h4>Calculator</h4>
        </nav>
        <div className="numberDisplayCont">
          <p>
            {enter ? (
              result
            ) : (
              <>
                {numbers.map((num, index) => (
                  <span key={index}>
                    {num}
                    {oprSymbol[index] && ` ${oprSymbol[index]} `}
                  </span>
                ))}
                {currentNum}
              </>
            )}
          </p>
        </div>
        <div className="buttonsCont">
          <input
            type="button"
            value="+"
            onClick={() => {
              handleOperator("+");
            }}
          />
          <input
            type="button"
            value="-"
            onClick={() => {
              handleOperator("-");
            }}
          />
          <input
            type="button"
            value="/"
            onClick={() => {
              handleOperator("/");
            }}
          />
          <input
            type="button"
            value="*"
            onClick={() => {
              handleOperator("*");
            }}
          />
          <input
            type="button"
            value="7"
            onClick={(e) => handleChange(e.target.value)}
          />
          <input
            type="button"
            value="8"
            onClick={(e) => handleChange(e.target.value)}
          />
          <input
            type="button"
            value="9"
            onClick={(e) => handleChange(e.target.value)}
          />
          <input
            type="button"
            value="AC"
            onClick={() => {
              clearDisplay();
            }}
          />
          <span onClick={handleDelete}>
            <img src={deleteLogo} alt="delete" width={30} height={30} />
          </span>
          <input
            type="button"
            value="4"
            onClick={(e) => handleChange(e.target.value)}
          />
          <input
            type="button"
            value="5"
            onClick={(e) => handleChange(e.target.value)}
          />
          <input
            type="button"
            value="6"
            onClick={(e) => handleChange(e.target.value)}
          />
          <input
            type="button"
            value="Enter"
            onClick={() => {
              handleCalc();
            }}
          />
          <input
            type="button"
            value="1"
            onClick={(e) => handleChange(e.target.value)}
          />
          <input
            type="button"
            value="2"
            onClick={(e) => handleChange(e.target.value)}
          />
          <input
            type="button"
            value="3"
            onClick={(e) => handleChange(e.target.value)}
          />
          <input
            type="button"
            value="0"
            onClick={(e) => handleChange(e.target.value)}
          />
          <input
            type="button"
            value="."
            className="dotButton"
            onClick={(e) => handleChange(e.target.value)}
          />
        </div>
      </div>
    </>
  );
}

export default App;
