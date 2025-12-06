import { Level, Rows } from "../app/models/GameModel";
import { PALAVRAS } from "./palavras";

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
  return wordsArray.slice(0, 3);
}


export function shuffleBoard(): Rows {
  const rows = {} as Rows;

  (Object.keys(PALAVRAS) as Level[]).forEach((level) => {
    const words = shuffleWords(PALAVRAS[level]).map((word) => ({
      string: word,
      counter: 0,
      level,
    }));

    rows[level] = {
      words,
      lines: 0,
    };
  });

  return rows;
}