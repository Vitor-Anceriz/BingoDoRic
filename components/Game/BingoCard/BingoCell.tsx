import { Word } from "@/app/models/GameModel";
import styles from "./BingoCard.module.css";

const BingoCell: React.FC<{
  cellContent: Word;
  handleClick: (word: Word, value: number) => void;
}> = ({ cellContent, handleClick }) => {
  return (
    <div className={styles.cell} onClick={() => handleClick(cellContent, 1)}>
      {cellContent.string}
      <div className={styles.cellControls}>
        <button className={styles.button_minus} onClick={() => handleClick(cellContent, -1)}>-</button>
        <span className={styles.counter}>{cellContent.counter}</span>
        <button className={styles.button_plus} onClick={() => handleClick(cellContent, 1)}>+</button>
      </div>
    </div>
  );
};

export default BingoCell;
