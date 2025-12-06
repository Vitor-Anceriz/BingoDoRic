"use client";
import { Word, Level, Rows } from "@/app/models/GameModel";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { shuffleBoard } from "./shuffleBoard";

interface GameState {
  rows: Rows;
  linesTotal: number;
  bingos: number;
}

const initialState: GameState = {
  rows: shuffleBoard(),
  linesTotal: 0,
  bingos: 0,
};

const GetLowestCounterWord = (words: Word[]) => {
  let lowestCounterWord = words[0];

  words.forEach((word) => {
    if (word.counter < lowestCounterWord.counter) {
      lowestCounterWord = word;
    }
  });

  return lowestCounterWord;
};

/*const EvaluateLine = (state: GameState, action: PayloadAction<Row>) => {
  const rowWords = state.rows.filter(
    (word) => word.words === action.payload.level
  );
  const wordsInitialized: boolean = rowWords.every((word) => word.counter >= 1);

  if (wordsInitialized) {
    const lowestCounterWord = GetLowestCounterWord(rowWords).counter;
    if (lowestCounterWord > state.linesTotal) {
      state.linesTotal = lowestCounterWord;
      EvaluateBingo(state);
    }
  } else {
    return;
  }
};*/

const EvaluateBingo = (state: GameState) => {
  console.log("Evaluating Bingo....");
};

function FindTargetArrayIndex(state: GameState, level: Level): number {
  const targetLevel = level;
  return state.rows.findIndex((row) => row.rowName === targetLevel);
}

function FindWordIndex(state: GameState, arrayIndex: number, str: string): number {
  const targetStr = action.payload.string;

  return state.rows[arrayIndex].words.findIndex(
    (word) => word.string === targetStr
  );
}

const gameSlice = createSlice({
  name: "Bingo",
  initialState,
  reducers: {
    IncrementWordCount: (state, action: PayloadAction<Word>) => {
      const targetArrayIndex = FindTargetArrayIndex(state, action.payload.level);
      const targetStrIndex = FindWordIndex(state, targetArrayIndex, action.payload.string)

      const target = state.words[targetIndex];
      target.counter++;
      EvaluateLine(state, action);
    },
    DecrementWordCount: (state, action: PayloadAction<Word>) => {
      const targetIndex = state.words.findIndex(
        (word) => word.string === action.payload.string
      );
      const target = state.words[targetIndex];

      if (target.counter > 0) {
        target.counter--;
        EvaluateLine(state, action);
      } else {
        alert("O valor nâo pode ser abaixo de 0");
      }
    },
    ResetGame: (state) => {
      state.bingos = 0;
      state.linesTotal = 0;
      state.words = shuffleBoard();
    },
  },
});

export const { IncrementWordCount, DecrementWordCount, ResetGame } =
  gameSlice.actions;
export default gameSlice.reducer;
