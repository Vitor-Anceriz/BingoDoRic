"use client";
import { Word } from "@/app/models/GameModel";
import styles from "./BingoCard.module.css";
import { IncrementWordCount, DecrementWordCount } from "@/lib/gameSlice";
import ActionButton from "@/components/ActionButton";
import { useAppDispatch } from "@/lib/hooks";

const BingoCell: React.FC<{
  cellContent: Word;
}> = ({ cellContent }) => {
  const dispatch = useAppDispatch();

  return (
    <div
      className={styles.cell}
      onClick={() => dispatch(IncrementWordCount(cellContent))}
    >
      {cellContent.string}
      <div className={styles.cellControls}>
        <ActionButton
          className={styles.button_minus}
          action={DecrementWordCount(cellContent)}
          disabled={cellContent.counter <= 0}
        >
          -
        </ActionButton>
        <span className={styles.counter}>{cellContent.counter}</span>
        <ActionButton className={styles.button_plus} action={IncrementWordCount(cellContent)}>
          +
        </ActionButton>
      </div>
    </div>
  );
};

export default BingoCell;
