import BingoCell from "./BingoCell";
import styles from "./BingoCard.module.css";
import { Word } from "@/app/models/GameModel";

const BingoRow: React.FC<{
  words: Word[];
  levelName: string;
  level: string;
  style: React.CSSProperties;
  handleClick: (word: Word, value: number) => void;
}> = ({ words, levelName, level, style, handleClick }) => {
  return (
    <>
      <div className={`${styles.cell} ${styles.header}`}>
        <div className={styles.headerText} style={style}>
          {levelName}
          <br />
          {level}
        </div>
      </div>
      {words.map((word) => (
        <BingoCell
          cellContent={word}
          key={word.string}
          handleClick={handleClick}
        />
      ))}
    </>
  );
};

export default BingoRow;
