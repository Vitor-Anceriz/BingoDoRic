import { GameBoard, Word } from "@/app/models/GameModel";
import styles from "./BingoCard.module.css";
import BingoRow from "./BingoRow";

const BingoCard: React.FC<{ board: GameBoard; handleClick: (word: Word, value: number) => void; }> = ({
  board,
  handleClick,
}) => {
  return (
    <div className={styles.card}>
      <BingoRow
        words={board.filter((word) => word.level === "dadas")}
        levelName="DADAS"
        level="X1"
        style={{ color: "#37dacd" }}
        handleClick={handleClick}
      />
      <BingoRow
        words={board.filter((word) => word.level === "puxadas")}
        levelName="PUXADAS"
        level="X2"
        style={{ color: "#ff4f9e" }}
        handleClick={handleClick}
      />
      <BingoRow
        words={board.filter((word) => word.level === "lixadas")}
        levelName="LIXADAS"
        level="X3"
        style={{ color: "#dc4eff" }}
        handleClick={handleClick}
      />
    </div>
  );
};

export default BingoCard;
