export type PlayerId = string;

export type GameId = string;

export type Move = {
  x: number;
  y: number;
};

export type GameState = {
  id: GameId;
  players: PlayerId[];
  currentPlayer: PlayerId;
  // ...board, phase, etc.
};
