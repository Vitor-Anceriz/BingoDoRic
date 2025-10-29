export type Level = "dadas" | "puxadas" | "lixadas";

export type Word = { string: string; counter: number; level: Level };

export type GameBoard = Word[];
