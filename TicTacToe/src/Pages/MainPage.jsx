import { useState, useEffect } from "react";
import "./MainPage.css";
import Background from "../components/Background";
import retryImg from "../assets/retry.png";
import { useLocation, Link } from "react-router-dom";
import backImg from "../assets/arrow-circle-left.png";
const MainPage = () => {
  //value selected states
  const [isCircle, setisCircle] = useState(false);
  const [isCross, setisCross] = useState(false);
  const [computerTurn, setComputerTurn] = useState(false);
  const [userScore, setuserScore] = useState(() => {
    return parseInt(localStorage.getItem("userScore")) || 0;
  });

  const [computerScore, setcomputerScore] = useState(() => {
    return parseInt(localStorage.getItem("computerScore")) || 0;
  });
  const [selectedValue, setselectedValue] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
  ]);

  //win,draw and clear baord states
  const [winner, setwinner] = useState(false);
  const [winSymbol, setwinSymbol] = useState("");
  const [draw, setdraw] = useState(false);
  const [winningPatternIndex, setWinningPatternIndex] = useState(null);
  const [clearBoard, setclearBoard] = useState(false);
  const winPatterns = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal 1
    [2, 4, 6], // Diagonal 2
  ];

  //audio variables
  const clickSound = new Audio("/sounds/clickSound.wav");
  const winSound = new Audio("/sounds/winSound.wav");
  const loseSound = new Audio("/sounds/loseSound.wav");
  const drawSound = new Audio("/sounds/drawSound.flac");
  const location = useLocation();
  const { soundEffects, difficulty } = location.state || {};

  const handleSelection = (index) => {
    if (computerTurn) return; // Prevent clicks during computer's turn

    if (soundEffects) {
      clickSound.currentTime = 0;
      clickSound.play().catch((err) => console.log("Audio play failed:", err));
    }

    const newArray = [...selectedValue];

    if (newArray[index] === "" && !winner && !draw) {
      if (isCircle) {
        newArray[index] = "O";
      } else if (isCross) {
        newArray[index] = "X";
      }

      setselectedValue(newArray);
      const result = checkWinner(newArray);

      if ((isCircle && result == "O") || (isCross && result == "X")) {
        const newScore = userScore + 1;
        setuserScore(newScore);
        localStorage.setItem("userScore", newScore);
      }
      if (!result && !draw && (isCircle || isCross)) {
        setComputerTurn(true);
        setTimeout(() => {
          handleRandomSelection(newArray);
          setComputerTurn(false);
        }, 100);
      }
    }
  };
  const getButtonClass = (value) => {
    if (value === "O") return "bgCircle";
    if (value === "X") return "bgCross";
    return "";
  };

  //for computer to check if it can win itself.
  const checkWin = (newArr) => {
    let index = null;
    if (isCircle) {
      for (let i = 0; i < winPatterns.length; i++) {
        const [a, b, c] = winPatterns[i];
        if (
          newArr[a] == "X" &&
          newArr[a] === newArr[b] &&
          newArr[a] != newArr[c]
        ) {
          if (newArr[c] == "") {
            index = c;
            break;
          }
        } else if (
          newArr[a] == "X" &&
          newArr[a] != newArr[b] &&
          newArr[a] === newArr[c]
        ) {
          if (newArr[b] == "") {
            index = b;
            break;
          }
        } else if (
          newArr[b] == "X" &&
          newArr[b] === newArr[c] &&
          newArr[b] != newArr[a]
        ) {
          if (newArr[a] == "") {
            index = a;
            break;
          }
        }
      }
    } else if (isCross) {
      for (let i = 0; i < winPatterns.length; i++) {
        const [a, b, c] = winPatterns[i];
        if (
          newArr[a] == "O" &&
          newArr[a] === newArr[b] &&
          newArr[a] != newArr[c]
        ) {
          if (newArr[c] == "") {
            index = c;
            break;
          }
        } else if (
          newArr[a] == "O" &&
          newArr[a] != newArr[b] &&
          newArr[a] === newArr[c]
        ) {
          if (newArr[b] == "") {
            index = b;
            break;
          }
        } else if (
          newArr[b] == "O" &&
          newArr[b] === newArr[c] &&
          newArr[b] != newArr[a]
        ) {
          if (newArr[a] == "") {
            index = a;
            break;
          }
        }
      }
    }
    return index;
  };

  //for computer to check if it can stop the win.
  const checkBlock = (newArr) => {
    let index = null;
    for (let i = 0; i < winPatterns.length; i++) {
      const [a, b, c] = winPatterns[i];
      if (newArr[a] && newArr[a] === newArr[b] && newArr[a] != newArr[c]) {
        if (newArr[c] == "") {
          index = c;
          break;
        }
      } else if (
        newArr[a] &&
        newArr[a] != newArr[b] &&
        newArr[a] === newArr[c]
      ) {
        if (newArr[b] == "") {
          index = b;
          break;
        }
      } else if (
        newArr[b] &&
        newArr[b] === newArr[c] &&
        newArr[b] != newArr[a]
      ) {
        if (newArr[a] == "") {
          index = a;
          break;
        }
      }
    }
    return index;
  };

  //for computers random selection
  const handleRandomSelection = (newArr) => {
    let randInd = randomIndex(newArr);
    let winIndex = 0;
    let index = 0;
    const symbol = isCircle ? "X" : "O";
    if (randInd === "") return;
    if (difficulty == "option1") {
      newArr[randInd] = symbol;
    } else if (difficulty == "option2") {
      index = checkBlock(newArr);
      if (index != null) {
        newArr[index] = symbol;
      } else {
        newArr[randInd] = symbol;
      }
    } else {
      winIndex = checkWin(newArr);
      index = checkBlock(newArr);
      if (winIndex != null) {
        newArr[winIndex] = symbol;
      } else if (index != null) {
        newArr[index] = symbol;
      } else {
        newArr[randInd] = symbol;
      }
    }

    setselectedValue(newArr);
    const result = checkWinner(newArr);
    if (result == symbol) {
      const newScore = computerScore + 1;
      setcomputerScore(newScore);
      localStorage.setItem("computerScore", newScore);
    }
  };

  const randomIndex = (newArr) => {
    const availableIndices = [];

    for (let i = 0; i < newArr.length; i++) {
      if (newArr[i] === "") {
        availableIndices.push(i);
      }
    }

    if (availableIndices.length === 0) {
      return null;
    }

    const randomIdx = Math.floor(Math.random() * availableIndices.length);
    return availableIndices[randomIdx];
  };

  const checkWinner = (board) => {
    for (let i = 0; i < winPatterns.length; i++) {
      const [a, b, c] = winPatterns[i];
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        if (board[a] == "O") {
          setwinSymbol("O");
          if (isCircle) {
            if (soundEffects) {
              winSound.currentTime = 0;
              winSound.play();
            }
          } else {
            if (soundEffects) {
              loseSound.currentTime = 0;
              loseSound.play();
            }
          }
        } else if (board[a] == "X") {
          setwinSymbol("X");
          if (isCross) {
            if (soundEffects) {
              winSound.currentTime = 0;
              winSound.play();
            }
          } else {
            if (soundEffects) {
              loseSound.currentTime = 0;
              loseSound.play();
            }
          }
        }
        setwinner(true);

        setWinningPatternIndex(i);

        return board[a];
      }
    }
    if (board.every((cell) => cell != "")) {
      setdraw(true);

      if (soundEffects) {
        drawSound.currentTime = 0;
        drawSound.play();
      }
    }
    return null;
  };
  const checkEquality = () => {
    const classNames = [
      "winnerLine row-0",
      "winnerLine row-1",
      "winnerLine row-2",
      "winnerLine col-0",
      "winnerLine col-1",
      "winnerLine col-2",
      "winnerLine diagonal-1",
      "winnerLine diagonal-2",
    ];

    return classNames[winningPatternIndex] || "";
  };

  const clearGrid = () => {
    setclearBoard(true);
    setisCircle(false);
    setisCross(false);
    setwinner(false);
    setdraw(false);
    setwinSymbol("");
    setselectedValue(["", "", "", "", "", "", "", "", ""]);
  };

  const handleResetScores = () => {
    if (window.confirm("Reset all scores to 0?")) {
      localStorage.removeItem("userScore");
      localStorage.removeItem("computerScore");
      setuserScore(0);
      setcomputerScore(0);
    }
  };
  useEffect(() => {
    localStorage.setItem("userScore", userScore);
    localStorage.setItem("computerScore", computerScore);
  }, [computerScore, userScore]);

  return (
    <div className="mainPageBackground">
      <Link to={"/"}>
        <div className="backIcon">
          <img src={backImg} alt="Back Icon" width={40} height={40} />
        </div>
      </Link>
      <Background />
      <div className="selectOXCont">
        <p>Select:</p>
        <div className="OXCont">
          <div
            className="OCont"
            onClick={() => {
              setisCircle(!isCircle);
            }}
          >
            O
          </div>
          <div
            className="XCont"
            onClick={() => {
              setisCross(!isCross);
            }}
          >
            X
          </div>
        </div>
      </div>
      <div className="gameHistoryCont">
        <span style={{ fontSize: "20px" }}>👤</span>
        Score: {localStorage.getItem("userScore") || 0} -{" "}
        {localStorage.getItem("computerScore") || 0}
        <span style={{ fontSize: "20px" }}>🤖</span>
        <span className="resetScoreIcon" onClick={handleResetScores}>
          <span> ↻</span>
        </span>
      </div>
      <div className={winner || draw ? "mainGrid gameOver" : "mainGrid"}>
        <input
          type="button"
          className={getButtonClass(selectedValue[0])}
          onClick={() => {
            handleSelection(0);
          }}
          value={selectedValue[0]}
        ></input>
        <input
          type="button"
          className={getButtonClass(selectedValue[1])}
          onClick={() => {
            handleSelection(1);
          }}
          value={selectedValue[1]}
        ></input>
        <input
          type="button"
          className={getButtonClass(selectedValue[2])}
          onClick={() => {
            handleSelection(2);
          }}
          value={selectedValue[2]}
        ></input>
        <input
          type="button"
          className={getButtonClass(selectedValue[3])}
          onClick={() => {
            handleSelection(3);
          }}
          value={selectedValue[3]}
        ></input>
        <input
          type="button"
          className={getButtonClass(selectedValue[4])}
          onClick={() => {
            handleSelection(4);
          }}
          value={selectedValue[4]}
        ></input>
        <input
          type="button"
          className={getButtonClass(selectedValue[5])}
          onClick={() => {
            handleSelection(5);
          }}
          value={selectedValue[5]}
        ></input>
        <input
          type="button"
          className={getButtonClass(selectedValue[6])}
          onClick={() => {
            handleSelection(6);
          }}
          value={selectedValue[6]}
        ></input>
        <input
          type="button"
          className={getButtonClass(selectedValue[7])}
          onClick={() => {
            handleSelection(7);
          }}
          value={selectedValue[7]}
        ></input>
        <input
          type="button"
          className={getButtonClass(selectedValue[8])}
          onClick={() => {
            handleSelection(8);
          }}
          value={selectedValue[8]}
        ></input>

        <div className={winner ? checkEquality() : ""}></div>
      </div>
      <div
        className="retryBtnCont"
        onClick={() => {
          clearGrid();
        }}
      >
        <img src={retryImg} alt="retry icon" width={30} height={30} />
      </div>
      {(winner || draw) && (
        <div className="winnerDisplayCont">
          <p
            className={
              draw
                ? "draw"
                : (winSymbol === "O" && isCircle) ||
                    (winSymbol === "X" && isCross)
                  ? "win"
                  : "lose"
            }
          >
            {draw
              ? "Draw!"
              : (winSymbol === "O" && isCircle) ||
                  (winSymbol === "X" && isCross)
                ? "You Win!"
                : "You Lose!"}
          </p>
        </div>
      )}
    </div>
  );
};

export default MainPage;
