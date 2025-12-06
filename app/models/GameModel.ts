export type Level = "dadas" | "puxadas" | "lixadas";

export type Word = { string: string; counter: number; level: Level };

export type Row = { words: Word[]; lines: number };

export type Rows = {
  [L in Level]: Row
};
