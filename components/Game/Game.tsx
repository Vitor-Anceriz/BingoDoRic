"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import BingoCard from "./BingoCard/BingoCard";
import { GameBoard, Level, Word } from "@/app/models/GameModel";
import { PALAVRAS } from "@/lib/palavras";
import styles from "./Game.module.css";
import Video from "./Video";
import RefreshIcn from "@/assets/refresh.png";

function shuffleWords(wordsArray: string[]) {
  let tmp,
    current,
    top = wordsArray.length;
  if (top) {
    while (--top) {
      current = Math.floor(Math.random() * (top + 1));
      tmp = wordsArray[current];
      wordsArray[current] = wordsArray[top];
      wordsArray[top] = tmp;
    }
  }
  return wordsArray;
}

function shuffleBoard(): GameBoard {
  return (Object.keys(PALAVRAS) as Level[]).flatMap((level) =>
    shuffleWords(PALAVRAS[level])
      .slice(0, 3)
      .map((word) => ({ string: word, counter: 0, level }))
  );
}

const BingoBoard: React.FC = () => {
  const [Board, setBoard] = useState<GameBoard | null>(null);
  const [showVideo, setShowVideo] = useState(true);

  useEffect(() => {
    handleShuffle();
  }, []);

  function handleShuffle() {
    setBoard(shuffleBoard());
  }

  function handleClick(word: Word, value: number) {
    setBoard((prevBoard) =>
      prevBoard!.map((item) =>
        item === word ? { ...item, counter: item.counter + value } : item
      )
    );
  }

  if (!Board) {
    return <div>Loading...</div>;
  }

  return (
    <div className={styles.game}>
      <div className={styles.board}>
        <div className="stats">
          <span>Linhas: </span>
          <span>Bingos: </span>
        </div>
        <BingoCard board={Board} handleClick={handleClick} />
        <div className={styles.controls}>
          <button className={styles.refresh_btn} onClick={handleShuffle}>
            <Image
              src={RefreshIcn}
              width={45}
              alt="Refresh Button icon"
            />
          </button>
          <div className="controlVideo">
            <span>Mostrar vídeo: </span>
            <label htmlFor="showVideo" className={styles.switch}>
              Mostrar Vídeo:
              <input
                type="checkbox"
                name="showVideo"
                id="showVideo"
                onChange={(e) => setShowVideo(e.target.checked)}
                checked={showVideo}
              />
              <span className={styles.slider}></span>
            </label>
          </div>
        </div>
      </div>
      {showVideo && <Video />}
    </div>
  );
};

export default BingoBoard;
