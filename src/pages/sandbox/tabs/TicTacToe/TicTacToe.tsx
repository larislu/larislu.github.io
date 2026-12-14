import styles from "./TicTacToe.module.css";
import { useState } from "react";

type Mark = "x" | "o" | "";
type Outcome = Mark | "draw";

const BOARD_SIZE = 4;
const SQUARE_COUNT = BOARD_SIZE * BOARD_SIZE;
const emptyBoard = () => Array.from({ length: SQUARE_COUNT }, () => "" as Mark);

const Square = ({
  value,
  onClick,
  disabled,
}: {
  value: Mark;
  onClick: () => void;
  disabled?: boolean;
}) => {
  return (
    <button
      className={styles.square}
      onClick={onClick}
      disabled={disabled || value !== ""}
    >
      {value}
    </button>
  );
};

const TicTacToe = () => {
  const [tictactoe, setTictactoe] = useState<Mark[]>(emptyBoard);
  const [player, setPlayer] = useState<"x" | "o">("x");
  const [outcome, setOutcome] = useState<Outcome>("");

  const checkVictor = (board: Mark[]) => {
    const lines: number[][] = [];

    for (let row = 0; row < BOARD_SIZE; row++) {
      lines.push(
        Array.from({ length: BOARD_SIZE }, (_, col) => row * BOARD_SIZE + col),
      );
    }
    for (let col = 0; col < BOARD_SIZE; col++) {
      lines.push(
        Array.from({ length: BOARD_SIZE }, (_, row) => row * BOARD_SIZE + col),
      );
    }
    lines.push(
      Array.from({ length: BOARD_SIZE }, (_, i) => i * BOARD_SIZE + i),
    );
    lines.push(
      Array.from(
        { length: BOARD_SIZE },
        (_, i) => i * BOARD_SIZE + (BOARD_SIZE - 1 - i),
      ),
    );

    return lines.some((line) => {
      const first = board[line[0]];
      return first !== "" && line.every((index) => board[index] === first);
    });
  };

  const clickSquare = (index: number) => {
    if (outcome !== "") return;

    const newBoard = [...tictactoe];
    newBoard[index] = player;
    setTictactoe(newBoard);

    if (checkVictor(newBoard)) {
      setOutcome(player);
      return;
    }
    if (newBoard.every((square) => square !== "")) {
      setOutcome("draw");
      return;
    }
    setPlayer(player === "x" ? "o" : "x");
  };

  const reset = () => {
    setTictactoe(emptyBoard());
    setPlayer("x");
    setOutcome("");
  };

  const gameOver = outcome !== "";

  return (
    <section className={styles.tool}>
      <div className={styles.container}>
        <div className={styles.board}>
          {tictactoe.map((value, index) => (
            <Square
              key={index}
              value={value}
              onClick={() => clickSquare(index)}
              disabled={gameOver}
            />
          ))}
        </div>
        <div className={styles.status}>player {player}</div>
        <div className={styles.status}>
          {outcome === "draw"
            ? "it's a draw"
            : outcome === ""
              ? ""
              : `victor ${outcome}`}
        </div>
        <button className={styles.resetButton} onClick={reset}>
          Play again
        </button>
      </div>
    </section>
  );
};

export default TicTacToe;
