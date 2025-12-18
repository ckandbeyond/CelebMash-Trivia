export interface Celebrity {
  id: string;
  name: string;
  gender: 'male' | 'female';
}

export enum GameState {
  START = 'START',
  LOADING = 'LOADING',
  PLAYING = 'PLAYING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export interface RoundData {
  parentA: Celebrity;
  parentB: Celebrity;
  generatedImageUrl: string;
  options: Celebrity[]; // Mix of parents + distractors
}

export interface GameStats {
  score: number;
  roundsPlayed: number;
  streak: number;
}
