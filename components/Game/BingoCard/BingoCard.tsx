"use client";
import { useAppSelector } from "@/lib/hooks";
import styles from "./BingoCard.module.css";
import BingoRow from "./BingoRow";

const BingoCard: React.FC = () => {
  const words = useAppSelector((state) => state.game.words);

  return (
    <div className={styles.card}>
      <BingoRow
        words={words.filter((word) => word.level === "dadas")}
        levelName="DADAS"
        level="X1"
        style={{ color: "#37dacd" }}
      />
      <BingoRow
        words={words.filter((word) => word.level === "puxadas")}
        levelName="PUXADAS"
        level="X2"
        style={{ color: "#ff4f9e" }}
      />
      <BingoRow
        words={words.filter((word) => word.level === "lixadas")}
        levelName="LIXADAS"
        level="X3"
        style={{ color: "#dc4eff" }}
      />
    </div>
  );
};

export default BingoCard;
