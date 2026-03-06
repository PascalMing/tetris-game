// 方块形状定义
export type TetrominoType = 'I' | 'J' | 'L' | 'O' | 'S' | 'T' | 'Z';

// 方块颜色定义
export const TETROMINO_COLORS: Record<TetrominoType, string> = {
  I: '#00f0f0',
  J: '#0000f0',
  L: '#f0a000',
  O: '#f0f000',
  S: '#00f000',
  T: '#a000f0',
  Z: '#f00000',
};

// 方块形状矩阵
export const TETROMINO_SHAPES: Record<TetrominoType, number[][]> = {
  I: [
    [0, 0, 0, 0],
    [1, 1, 1, 1],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ],
  J: [
    [1, 0, 0],
    [1, 1, 1],
    [0, 0, 0],
  ],
  L: [
    [0, 0, 1],
    [1, 1, 1],
    [0, 0, 0],
  ],
  O: [
    [1, 1],
    [1, 1],
  ],
  S: [
    [0, 1, 1],
    [1, 1, 0],
    [0, 0, 0],
  ],
  T: [
    [0, 1, 0],
    [1, 1, 1],
    [0, 0, 0],
  ],
  Z: [
    [1, 1, 0],
    [0, 1, 1],
    [0, 0, 0],
  ],
};

// 游戏画布尺寸
export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;

// 游戏状态
export type GameState = 'idle' | 'playing' | 'paused' | 'gameover';

// 当前方块
export interface CurrentPiece {
  type: TetrominoType;
  shape: number[][];
  x: number;
  y: number;
}

// 游戏数据
export interface TetrisData {
  board: (string | null)[][];
  currentPiece: CurrentPiece | null;
  nextPiece: CurrentPiece | null;
  score: number;
  level: number;
  lines: number;
  gameState: GameState;
  speed: number;
}
