import { useState } from "react";
import "./TicTacToe.css";
import circleIcon from "../Assets/circle.png";
import crossIcon from "../Assets/cross.png";


const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [xTurn, setXTurn] = useState(true);
  const [winner, setWinner] = useState(null);

  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];

  const checkWinner = (newBoard) => {
    for (let pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[a] === newBoard[c]
      ) {
        setWinner(newBoard[a]);
        return;
      }
    }
  };

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = xTurn ? "X" : "O";

    setBoard(newBoard);
    setXTurn(!xTurn);
    checkWinner(newBoard);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setXTurn(true);
    setWinner(null);
  };

  return (
    <div className="container">
      <h1 className="title">
        Tic Tac Toe <span>React</span>
      </h1>

      <div className="board">
        {board.map((value, index) => (
          <div
            key={index}
            className="box"
            onClick={() => handleClick(index)}
          >
            {value === "X" && <img src={crossIcon} alt="X" />}
            {value === "O" && <img src={circleIcon} alt="O"/>}
          </div>
        ))}
      </div>

      {winner && <h2 className="winner">Winner: {winner}</h2>}

      <button className="reset" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
};

export default TicTacToe;
