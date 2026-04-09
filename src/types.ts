export type TileType = 'blue' | 'pink' | 'purple' | 'green' | 'yellow' | 'red';

export type SpecialType = 'striped-h' | 'striped-v' | 'wrapped' | 'color-bomb';

export interface Tile {
  id: string;
  type: TileType;
  x: number;
  y: number;
  special?: SpecialType;
}

export type GameState = 'loading' | 'start' | 'level-select' | 'playing' | 'paused' | 'gameover' | 'level-complete';

export interface GameStats {
  score: number;
  moves: number;
  combo: number;
  level: number;
  targetScore: number;
  stars: number;
}

export interface LevelData {
  id: number;
  targetScore: number;
  moves: number;
  unlocked: boolean;
  stars: number;
}
