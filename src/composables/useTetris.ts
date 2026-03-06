import { ref } from 'vue';
import {
  BOARD_WIDTH,
  BOARD_HEIGHT,
  TETROMINO_SHAPES,
  TETROMINO_COLORS,
  type TetrominoType,
  type CurrentPiece,
  type GameState,
} from '../types/tetris';

// 创建空画布
function createEmptyBoard() {
  return Array(BOARD_HEIGHT)
    .fill(null)
    .map(() => Array(BOARD_WIDTH).fill(null));
}

// 生成随机方块
function randomPiece(): CurrentPiece {
  const types: TetrominoType[] = ['I', 'J', 'L', 'O', 'S', 'T', 'Z'];
  const type = types[Math.floor(Math.random() * types.length)];
  const shape = TETROMINO_SHAPES[type];
  return {
    type,
    shape: shape.map(row => [...row]),
    x: Math.floor((BOARD_WIDTH - shape[0].length) / 2),
    y: 0,
  };
}

// 旋转方块
function rotatePiece(shape: number[][]): number[][] {
  const N = shape.length;
  const rotated: number[][] = Array(N)
    .fill(null)
    .map(() => Array(N).fill(0));

  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      rotated[j][N - 1 - i] = shape[i][j];
    }
  }
  return rotated;
}

// 检查碰撞
function checkCollision(
  shape: number[][],
  x: number,
  y: number,
  board: (string | null)[][]
): boolean {
  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col]) {
        const newX = x + col;
        const newY = y + row;

        // 检查边界
        if (
          newX < 0 ||
          newX >= BOARD_WIDTH ||
          newY >= BOARD_HEIGHT
        ) {
          return true;
        }

        // 检查是否与已有方块碰撞
        if (newY >= 0 && board[newY][newX]) {
          return true;
        }
      }
    }
  }
  return false;
}

// 锁定方块到画布
function lockPiece(
  piece: CurrentPiece,
  board: (string | null)[][]
): (string | null)[][] {
  const newBoard = board.map(row => [...row]);
  const color = TETROMINO_COLORS[piece.type];

  for (let row = 0; row < piece.shape.length; row++) {
    for (let col = 0; col < piece.shape[row].length; col++) {
      if (piece.shape[row][col]) {
        const boardY = piece.y + row;
        const boardX = piece.x + col;
        if (boardY >= 0 && boardY < BOARD_HEIGHT) {
          newBoard[boardY][boardX] = color;
        }
      }
    }
  }
  return newBoard;
}

// 消除完整的行
function clearLines(board: (string | null)[][]): {
  newBoard: (string | null)[][];
  linesCleared: number;
} {
  let linesCleared = 0;
  const newBoard = board.filter(row => {
    const isFull = row.every(cell => cell !== null);
    if (isFull) {
      linesCleared++;
      return false;
    }
    return true;
  });

  // 在顶部添加空行
  while (newBoard.length < BOARD_HEIGHT) {
    newBoard.unshift(Array(BOARD_WIDTH).fill(null));
  }

  return { newBoard, linesCleared };
}

// 计算分数
function calculateScore(linesCleared: number, level: number): number {
  const points = [0, 100, 300, 500, 800];
  return points[linesCleared] * level;
}

// 计算速度（毫秒）
function calculateSpeed(level: number): number {
  return Math.max(100, 1000 - (level - 1) * 100);
}

export function useTetris() {
  const gameState = ref<GameState>('idle');
  const board = ref(createEmptyBoard());
  const currentPiece = ref<CurrentPiece | null>(null);
  const nextPiece = ref<CurrentPiece | null>(null);
  const score = ref(0);
  const level = ref(1);
  const lines = ref(0);
  const speed = ref(1000);

  let gameInterval: number | null = null;

  // 开始游戏
  function startGame() {
    gameState.value = 'playing';
    board.value = createEmptyBoard();
    score.value = 0;
    level.value = 1;
    lines.value = 0;
    speed.value = 1000;

    currentPiece.value = randomPiece();
    nextPiece.value = randomPiece();

    startGameLoop();
  }

  // 开始游戏循环
  function startGameLoop() {
    if (gameInterval) clearInterval(gameInterval);

    gameInterval = window.setInterval(() => {
      moveDown();
    }, speed.value);
  }

  // 暂停游戏
  function pauseGame() {
    if (gameState.value === 'playing') {
      gameState.value = 'paused';
      if (gameInterval) clearInterval(gameInterval);
    } else if (gameState.value === 'paused') {
      gameState.value = 'playing';
      startGameLoop();
    }
  }

  // 移动下方块
  function moveDown() {
    if (!currentPiece.value || gameState.value !== 'playing') return;

    const piece = currentPiece.value;
    const newY = piece.y + 1;

    if (checkCollision(piece.shape, piece.x, newY, board.value)) {
      // 锁定方块
      board.value = lockPiece(piece, board.value);
      
      // 消除行
      const { newBoard, linesCleared } = clearLines(board.value);
      board.value = newBoard;

      // 更新分数和等级
      if (linesCleared > 0) {
        lines.value += linesCleared;
        score.value += calculateScore(linesCleared, level.value);
        level.value = Math.floor(lines.value / 10) + 1;
        speed.value = calculateSpeed(level.value);
        startGameLoop(); // 更新速度
      }

      // 生成新方块
      currentPiece.value = nextPiece.value;
      nextPiece.value = randomPiece();

      // 检查游戏结束
      if (currentPiece.value && checkCollision(
        currentPiece.value.shape,
        currentPiece.value.x,
        currentPiece.value.y,
        board.value
      )) {
        gameOver();
      }
    } else {
      piece.y = newY;
    }
  }

  // 向左移动
  function moveLeft() {
    if (!currentPiece.value || gameState.value !== 'playing') return;

    const piece = currentPiece.value;
    if (!checkCollision(piece.shape, piece.x - 1, piece.y, board.value)) {
      piece.x--;
    }
  }

  // 向右移动
  function moveRight() {
    if (!currentPiece.value || gameState.value !== 'playing') return;

    const piece = currentPiece.value;
    if (
      !checkCollision(piece.shape, piece.x + 1, piece.y, board.value)
    ) {
      piece.x++;
    }
  }

  // 旋转方块
  function rotate() {
    if (!currentPiece.value || gameState.value !== 'playing') return;

    const piece = currentPiece.value;
    const rotatedShape = rotatePiece(piece.shape);

    // 尝试普通旋转
    if (!checkCollision(rotatedShape, piece.x, piece.y, board.value)) {
      piece.shape = rotatedShape;
      return;
    }

    // 尝试向左调整
    if (
      !checkCollision(rotatedShape, piece.x - 1, piece.y, board.value)
    ) {
      piece.x--;
      piece.shape = rotatedShape;
      return;
    }

    // 尝试向右调整
    if (
      !checkCollision(rotatedShape, piece.x + 1, piece.y, board.value)
    ) {
      piece.x++;
      piece.shape = rotatedShape;
      return;
    }

    // 尝试向上调整（用于I方块）
    if (
      !checkCollision(rotatedShape, piece.x, piece.y - 1, board.value)
    ) {
      piece.y--;
      piece.shape = rotatedShape;
      return;
    }
  }

  // 快速下落
  function hardDrop() {
    if (!currentPiece.value || gameState.value !== 'playing') return;

    while (true) {
      const piece = currentPiece.value;
      if (checkCollision(piece.shape, piece.x, piece.y + 1, board.value)) {
        moveDown();
        return;
      }
      piece.y++;
      score.value += 2; // 硬下落每格加2分
    }
  }

  // 游戏结束
  function gameOver() {
    gameState.value = 'gameover';
    if (gameInterval) clearInterval(gameInterval);
  }

  // 键盘事件处理
  function handleKeyDown(event: KeyboardEvent) {
    if (gameState.value === 'gameover') {
      if (event.key === 'Enter' || event.key === ' ') {
        startGame();
      }
      return;
    }

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        moveLeft();
        break;
      case 'ArrowRight':
        event.preventDefault();
        moveRight();
        break;
      case 'ArrowDown':
        event.preventDefault();
        moveDown();
        score.value += 1; // 软下落每格加1分
        break;
      case 'ArrowUp':
        event.preventDefault();
        rotate();
        break;
      case ' ':
        event.preventDefault();
        hardDrop();
        break;
      case 'p':
      case 'P':
        event.preventDefault();
        pauseGame();
        break;
    }
  }

  return {
    gameState,
    board,
    currentPiece,
    nextPiece,
    score,
    level,
    lines,
    speed,
    startGame,
    pauseGame,
    moveLeft,
    moveRight,
    moveDown,
    rotate,
    hardDrop,
    gameOver,
    handleKeyDown,
  };
}
