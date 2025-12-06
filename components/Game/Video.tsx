"use client";

import Image from "next/image";
import styles from "./Game.module.css";
import shuffleIcon from "../../assets/shuffle.png";
import React, { useRef, useState } from "react";

function shuffleVideo() {
  //TODO: implement this function
  console.log("test");
}

const Video: React.FC = () => {
  const [videoId, setVideoId] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const extractVideoId = (url: string) => {
    try {
      const urlObj = new URL(url);

      if (urlObj.hostname.includes("youtube.com")) {
        return urlObj.searchParams.get("v");
      }

      if (urlObj.hostname.includes("youtu.be")) {
        return urlObj.pathname.slice(1);
      }

      return null;
    } catch (e) {
      console.error(e);
      return null;
    }
  };

  const handlePlay = () => {
    if (inputRef.current) {
      const id = extractVideoId(inputRef.current.value) ?? setVideoId("");
      setVideoId(id!);
    }
  };

  const handlePressEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handlePlay();
  };

  return (
    <div className={styles.video_wrapper}>
      <div className={styles.video_controls}>
        <button className={styles.button_icon} onClick={shuffleVideo}>
          <Image height={40} src={shuffleIcon} alt="Shuffle Icon" />
        </button>
        <input
          type="text"
          name="youtubeUrl"
          id="youtubeUrl"
          placeholder="Link do vídeo"
          ref={inputRef}
          onKeyDown={handlePressEnter}
        />
        <button className={styles.button_icon} onClick={handlePlay}>
          <Image src={shuffleIcon} alt="Play Icon" height={40} />
        </button>
      </div>
      {videoId ? (
        <iframe
          className={styles.video}
          width="854"
          height="480"
          src={`https://www.youtube-nocookie.com/embed/${videoId}`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      ) : (
        <p className={styles.video}>Please insert a valid video URL</p>
      )}
    </div>
  );
};

export default Video;
