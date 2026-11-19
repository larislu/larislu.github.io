import styles from "./Sandbox.module.css";
import { useState } from "react";

type Square = "x" | "o" | "";

const Square = ({ value, onClick }: { value: Square; onClick: () => void }) => {
  return (
    <button className={styles.square} onClick={onClick} disabled={value !== ""}>
      {value}
    </button>
  );
};

const Sandbox = () => {
  const [tictactoe, setTictactoe] = useState<Square[]>([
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
  const [player, setPlayer] = useState<"x" | "o">("x");
  const [victor, setVictor] = useState<Square>("");

  const clickSquare = (index: number) => {
    const newBoard = [...tictactoe];
    newBoard[index] = player;
    setTictactoe(newBoard);
    const hasVictor = checkVictor(newBoard);
    if (hasVictor) {
      setVictor(player);
      return;
    }
    setPlayer(player === "x" ? "o" : "x");
  };

  const checkVictor = (tictactoe: Square[]) => {
    console.log("checkVictor");
    if (
      tictactoe[0] === tictactoe[1] &&
      tictactoe[1] === tictactoe[2] &&
      tictactoe[0] !== ""
    ) {
      return true;
    }
    if (
      tictactoe[3] === tictactoe[4] &&
      tictactoe[4] === tictactoe[5] &&
      tictactoe[3] !== ""
    ) {
      return true;
    }
    if (
      tictactoe[6] === tictactoe[7] &&
      tictactoe[7] === tictactoe[8] &&
      tictactoe[6] !== ""
    ) {
      return true;
    }
    if (
      tictactoe[0] === tictactoe[3] &&
      tictactoe[3] === tictactoe[6] &&
      tictactoe[0] !== ""
    ) {
      return true;
    }
    if (
      tictactoe[1] === tictactoe[4] &&
      tictactoe[4] === tictactoe[7] &&
      tictactoe[1] !== ""
    ) {
      return true;
    }
    if (
      tictactoe[2] === tictactoe[5] &&
      tictactoe[5] === tictactoe[8] &&
      tictactoe[2] !== ""
    ) {
      return true;
    }
    if (
      tictactoe[0] === tictactoe[4] &&
      tictactoe[4] === tictactoe[8] &&
      tictactoe[0] !== ""
    ) {
      return true;
    }
    if (
      tictactoe[2] === tictactoe[4] &&
      tictactoe[4] === tictactoe[6] &&
      tictactoe[2] !== ""
    ) {
      return true;
    }
    return false;
  };

  return (
    <div className={styles.container}>
      <div className={styles.row}>
        <Square value={tictactoe[0]} onClick={() => clickSquare(0)} />
        <Square value={tictactoe[1]} onClick={() => clickSquare(1)} />
        <Square value={tictactoe[2]} onClick={() => clickSquare(2)} />
      </div>
      <div className={styles.row}>
        <Square value={tictactoe[3]} onClick={() => clickSquare(3)} />
        <Square value={tictactoe[4]} onClick={() => clickSquare(4)} />
        <Square value={tictactoe[5]} onClick={() => clickSquare(5)} />
      </div>
      <div className={styles.row}>
        <Square value={tictactoe[6]} onClick={() => clickSquare(6)} />
        <Square value={tictactoe[7]} onClick={() => clickSquare(7)} />
        <Square value={tictactoe[8]} onClick={() => clickSquare(8)} />
      </div>
      <div>player {player}</div>
      <div>victor {victor}</div>
    </div>
  );
};

export default Sandbox;
