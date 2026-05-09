export type Direction = 0 | 1 | 2 | 3; // 0: North, 1: East, 2: South, 3: West

export interface Position {
  x: number;
  y: number;
}

export interface LevelConfig {
  id: number;
  grid: number[][]; // 10x10
  startPos: Position;
  startDir: Direction;
  finishPos: Position;
  availableBlocks: string[];
  maxBlocks?: number;
  hint: string;
}

export type GameStatus = 'playing' | 'running' | 'win' | 'fail' | 'reset';
