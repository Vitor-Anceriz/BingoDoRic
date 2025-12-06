"use client";
import Image from "next/image";
import BingoCard from "./BingoCard/BingoCard";
import styles from "./Game.module.css";
import Video from "./Video";
import RefreshIcn from "@/assets/refresh.png";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { ResetGame } from "@/lib/gameSlice";

const Game: React.FC = () => {
  const [showVideo, setShowVideo] = useState(true);
  const dispatch = useAppDispatch();
  const lines = useAppSelector((state) => state.game.linesTotal);
  const bingos = useAppSelector((state) => state.game.bingos);

  return (
    <div className={styles.game}>
      <div className={styles.board}>
        <div className="stats">
          <span>Linhas: {lines} </span>
          <span>Bingos: {bingos}</span>
        </div>
        <BingoCard />
        <div className={styles.controls}>
          <button
            className={styles.refresh_btn}
            onClick={() => dispatch(ResetGame())}
          >
            <Image src={RefreshIcn} width={45} alt="Refresh Button icon" />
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

export default Game;
