<template>
  <div id="app" style="min-height: 100vh; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; display: flex; flex-direction: column; align-items: center;">
    
    <!-- 标题 -->
    <h1 style="color: white; text-align: center; margin: 20px 0; font-size: 36px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">
      🎮 俄罗斯方块
    </h1>

    <!-- 游戏主区域 -->
    <div style="display: flex; gap: 30px; flex-wrap: wrap; justify-content: center; align-items: flex-start;">
      
      <!-- 游戏信息面板 -->
      <div style="background: rgba(0,0,0,0.3); padding: 20px; border-radius: 8px; color: white; min-width: 140px;">
        <div style="margin-bottom: 15px;">
          <div style="font-size: 14px; opacity: 0.8; margin-bottom: 5px;">分数</div>
          <div style="font-size: 28px; font-weight: bold;">{{ score }}</div>
        </div>
        <div style="margin-bottom: 15px;">
          <div style="font-size: 14px; opacity: 0.8; margin-bottom: 5px;">等级</div>
          <div style="font-size: 28px; font-weight: bold;">{{ level }}</div>
        </div>
        <div style="margin-bottom: 15px;">
          <div style="font-size: 14px; opacity: 0.8; margin-bottom: 5px;">行数</div>
          <div style="font-size: 28px; font-weight: bold;">{{ lines }}</div>
        </div>
        <div>
          <div style="font-size: 14px; opacity: 0.8; margin-bottom: 10px;">下一个</div>
          <div style="display: flex; justify-content: center; background: rgba(0,0,0,0.2); border-radius: 4px; padding: 10px;">
            <canvas 
              ref="nextCanvas" 
              width="100" 
              height="100"
              style="display: block;"
            />
          </div>
        </div>
      </div>

      <!-- 游戏画布容器 -->
      <div style="position: relative; border: 2px solid rgba(255,255,255,0.3); border-radius: 8px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.3);">
        <canvas 
          ref="canvas" 
          width="300" 
          height="600"
          style="display: block; background: rgba(0,0,0,0.2);"
        />
        
        <!-- 游戏状态覆盖层 -->
        <div v-if="gameState === 'idle'" style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center;">
          <div style="text-align: center; color: white;">
            <h2 style="font-size: 32px; margin: 0 0 15px 0;">俄罗斯方块</h2>
            <p style="font-size: 18px; margin: 0 0 20px 0; opacity: 0.8;">按空格键或点击开始</p>
            <button 
              @click="startGame"
              style="padding: 15px 30px; font-size: 18px; background: rgba(102,126,234,0.8); color: white; border: none; border-radius: 8px; cursor: pointer;"
            >
              开始游戏
            </button>
          </div>
        </div>

        <div v-if="gameState === 'paused'" style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center;">
          <div style="text-align: center; color: white;">
            <h2 style="font-size: 32px; margin: 0 0 20px 0;">游戏暂停</h2>
            <button 
              @click="pauseGame"
              style="padding: 15px 30px; font-size: 18px; background: rgba(102,126,234,0.8); color: white; border: none; border-radius: 8px; cursor: pointer;"
            >
              继续游戏
            </button>
          </div>
        </div>

        <div v-if="gameState === 'gameover'" style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center;">
          <div style="text-align: center; color: white;">
            <h2 style="font-size: 32px; margin: 0 0 15px 0;">游戏结束</h2>
            <p style="font-size: 18px; margin: 0 0 20px 0; opacity: 0.8;">最终分数: {{ score }}</p>
            <button 
              @click="startGame"
              style="padding: 15px 30px; font-size: 18px; background: rgba(102,126,234,0.8); color: white; border: none; border-radius: 8px; cursor: pointer;"
            >
              重新开始
            </button>
          </div>
        </div>
      </div>

      <!-- 控制按钮 -->
      <div style="display: flex; flex-direction: column; gap: 15px;">
        <button 
          @click="startGame"
          style="padding: 15px 30px; font-size: 18px; background: rgba(102,126,234,0.8); color: white; border: none; border-radius: 8px; cursor: pointer;"
        >
          开始
        </button>
        <button 
          @click="pauseGame"
          style="padding: 15px 30px; font-size: 18px; background: rgba(255,255,255,0.2); color: white; border: none; border-radius: 8px; cursor: pointer;"
        >
          暂停
        </button>
        <div style="margin-top: 10px;">
          <div style="color: rgba(255,255,255,0.8); font-size: 14px; margin-bottom: 10px; text-align: center;">控制</div>
          <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <button @click="rotate" style="width: 60px; height: 60px; font-size: 24px; background: rgba(255,255,255,0.2); color: white; border: none; border-radius: 8px; cursor: pointer;">↑</button>
          </div>
          <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 10px;">
            <button @click="moveLeft" style="width: 60px; height: 60px; font-size: 24px; background: rgba(255,255,255,0.2); color: white; border: none; border-radius: 8px; cursor: pointer;">←</button>
            <button @click="moveDown" style="width: 60px; height: 60px; font-size: 24px; background: rgba(255,255,255,0.2); color: white; border: none; border-radius: 8px; cursor: pointer;">↓</button>
            <button @click="moveRight" style="width: 60px; height: 60px; font-size: 24px; background: rgba(255,255,255,0.2); color: white; border: none; border-radius: 8px; cursor: pointer;">→</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 操作说明 -->
    <div style="margin-top: 30px; color: rgba(255,255,255,0.8); text-align: center; font-size: 14px;">
      <p>方向键控制移动 | ↑ 旋转 | ↓ 加速 | 空格 快速下落 | P 暂停</p>
    </div>

    <!-- 调试信息 -->
    <div style="position: fixed; top: 10px; right: 10px; background: rgba(0,0,0,0.8); color: #4ade80; padding: 10px; border-radius: 4px; font-family: monospace; font-size: 12px;">
      <div>状态: {{ gameState }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

// 游戏配置
const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;
const CELL_SIZE = 30;

// 方块形状和颜色
const SHAPES = {
  I: [[1, 1, 1, 1]],
  J: [[1, 0, 0], [1, 1, 1]],
  L: [[0, 0, 1], [1, 1, 1]],
  O: [[1, 1], [1, 1]],
  S: [[0, 1, 1], [1, 1, 0]],
  T: [[0, 1, 0], [1, 1, 1]],
  Z: [[1, 1, 0], [0, 1, 1]]
};

const COLORS = {
  I: '#00f0f0',
  J: '#0000f0',
  L: '#f0a000',
  O: '#f0f000',
  S: '#00f000',
  T: '#a000f0',
  Z: '#f00000'
};

// 游戏状态
const canvas = ref<HTMLCanvasElement | null>(null);
const nextCanvas = ref<HTMLCanvasElement | null>(null);
const gameState = ref<'idle' | 'playing' | 'paused' | 'gameover'>('idle');
const score = ref(0);
const level = ref(1);
const lines = ref(0);

// 游戏数据
let board: (string | null)[][] = [];
let currentPiece: { type: keyof typeof COLORS; shape: number[][]; x: number; y: number; } | null = null;
let nextPiece: { type: keyof typeof COLORS; shape: number[][]; } | null = null;
let gameInterval: number | null = null;
let dropInterval = 1000;

// 创建空画布
function createBoard() {
  return Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(null));
}

// 生成随机方块
function randomPiece() {
  const types = Object.keys(SHAPES) as Array<keyof typeof COLORS>;
  const type = types[Math.floor(Math.random() * types.length)];
  const shape = SHAPES[type].map(row => [...row]);
  return {
    type,
    shape,
    x: Math.floor((BOARD_WIDTH - shape[0].length) / 2),
    y: 0
  };
}

// 碰撞检测
function checkCollision(shape: number[][], x: number, y: number): boolean {
  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col]) {
        const newX = x + col;
        const newY = y + row;
        
        if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
          return true;
        }
        
        if (newY >= 0 && board[newY][newX]) {
          return true;
        }
      }
    }
  }
  return false;
}

// 裁剪形状的空白边缘
function trimShape(shape: number[][]): number[][] {
  // 找到有数据的行和列
  const rows = shape.length;
  const cols = shape[0].length;
  
  // 找到第一个有数据的行
  let firstRow = 0;
  while (firstRow < rows && shape[firstRow].every(cell => cell === 0)) {
    firstRow++;
  }
  
  // 找到最后一个有数据的行
  let lastRow = rows - 1;
  while (lastRow >= 0 && shape[lastRow].every(cell => cell === 0)) {
    lastRow--;
  }
  
  // 找到第一个有数据的列
  let firstCol = cols;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (shape[r][c] === 1 && c < firstCol) {
        firstCol = c;
      }
    }
  }
  
  // 找到最后一个有数据的列
  let lastCol = -1;
  for (let r = 0; r < rows; r++) {
    for (let c = cols - 1; c >= 0; c--) {
      if (shape[r][c] === 1 && c > lastCol) {
        lastCol = c;
      }
    }
  }
  
  // 如果没有找到数据，返回原形状
  if (firstRow > lastRow || firstCol > lastCol) {
    return shape;
  }
  
  // 裁剪形状
  const trimmed: number[][] = [];
  for (let r = firstRow; r <= lastRow; r++) {
    trimmed.push(shape[r].slice(firstCol, lastCol + 1));
  }
  
  return trimmed;
}

// 旋转方块
function rotatePiece(shape: number[][]): number[][] {
  const rows = shape.length;
  const cols = shape[0].length;
  
  // 创建旋转后的形状（列数变行数，行数变列数）
  const rotated: number[][] = [];
  for (let c = 0; c < cols; c++) {
    const newRow: number[] = [];
    for (let r = rows - 1; r >= 0; r--) {
      newRow.push(shape[r][c]);
    }
    rotated.push(newRow);
  }
  
  // 裁剪空白边缘
  return trimShape(rotated);
}

// 锁定方块
function lockPiece() {
  if (!currentPiece) return;
  
  const { shape, x, y, type } = currentPiece;
  const color = COLORS[type];
  
  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col]) {
        const boardY = y + row;
        const boardX = x + col;
        if (boardY >= 0 && boardY < BOARD_HEIGHT) {
          board[boardY][boardX] = color;
        }
      }
    }
  }
  
  // 检查游戏结束
  if (y <= 0) {
    gameState.value = 'gameover';
    stopGame();
    return;
  }
  
  // 消除行
  clearLines();
  
  // 使用下一个方块作为当前方块
  if (nextPiece) {
    currentPiece = {
      type: nextPiece.type,
      shape: nextPiece.shape.map(row => [...row]),
      x: Math.floor((BOARD_WIDTH - nextPiece.shape[0].length) / 2),
      y: 0
    };
  } else {
    currentPiece = randomPiece();
  }
  
  // 生成新的下一个方块
  const types = Object.keys(SHAPES) as Array<keyof typeof COLORS>;
  const newType = types[Math.floor(Math.random() * types.length)];
  const newShape = SHAPES[newType].map(row => [...row]);
  nextPiece = { type: newType, shape: newShape };
  
  // 更新下一个方块显示
  drawNextPiece();
  
  // 再次检查碰撞
  if (checkCollision(currentPiece.shape, currentPiece.x, currentPiece.y)) {
    gameState.value = 'gameover';
    stopGame();
  }
}

// 消除行
function clearLines() {
  let clearedLines = 0;
  
  for (let y = BOARD_HEIGHT - 1; y >= 0; y--) {
    if (board[y].every(cell => cell !== null)) {
      board.splice(y, 1);
      board.unshift(Array(BOARD_WIDTH).fill(null));
      clearedLines++;
      y++; // 重新检查当前行
    }
  }
  
  if (clearedLines > 0) {
    lines.value += clearedLines;
    score.value += clearedLines * 100 * level.value;
    
    // 升级
    if (lines.value >= level.value * 10) {
      level.value++;
      dropInterval = Math.max(100, 1000 - (level.value - 1) * 100);
      resetDropInterval();
    }
  }
}

// 绘制游戏
function draw() {
  if (!canvas.value) return;
  
  const ctx = canvas.value.getContext('2d');
  if (!ctx) return;
  
  // 清空画布
  ctx.clearRect(0, 0, canvas.value.width, canvas.value.height);
  
  // 绘制虚线网格
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]); // 虚线模式：4px实线，4px空白
  
  // 绘制垂直线
  for (let x = 0; x <= BOARD_WIDTH; x++) {
    ctx.beginPath();
    ctx.moveTo(x * CELL_SIZE, 0);
    ctx.lineTo(x * CELL_SIZE, BOARD_HEIGHT * CELL_SIZE);
    ctx.stroke();
  }
  
  // 绘制水平线
  for (let y = 0; y <= BOARD_HEIGHT; y++) {
    ctx.beginPath();
    ctx.moveTo(0, y * CELL_SIZE);
    ctx.lineTo(BOARD_WIDTH * CELL_SIZE, y * CELL_SIZE);
    ctx.stroke();
  }
  
  // 恢复实线模式
  ctx.setLineDash([]);
  
  // 绘制已锁定的方块
  for (let y = 0; y < BOARD_HEIGHT; y++) {
    for (let x = 0; x < BOARD_WIDTH; x++) {
      if (board[y][x]) {
        drawCell(ctx, x, y, board[y][x]!);
      }
    }
  }
  
  // 绘制当前方块
  if (currentPiece && gameState.value === 'playing') {
    const { shape, x, y, type } = currentPiece;
    const color = COLORS[type];
    
    for (let row = 0; row < shape.length; row++) {
      for (let col = 0; col < shape[row].length; col++) {
        if (shape[row][col]) {
          drawCell(ctx, x + col, y + row, color);
        }
      }
    }
  }
}

// 绘制单元格
function drawCell(ctx: CanvasRenderingContext2D, x: number, y: number, color: string, cellSize: number = CELL_SIZE) {
  const padding = 2;
  ctx.fillStyle = color;
  ctx.fillRect(
    x * cellSize + padding,
    y * cellSize + padding,
    cellSize - padding * 2,
    cellSize - padding * 2
  );
  
  // 高光
  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.fillRect(
    x * cellSize + padding,
    y * cellSize + padding,
    cellSize - padding * 2,
    3
  );
}

// 绘制下一个方块
function drawNextPiece() {
  if (!nextCanvas.value || !nextPiece) return;
  
  const ctx = nextCanvas.value.getContext('2d');
  if (!ctx) return;
  
  const { shape, type } = nextPiece;
  const color = COLORS[type];
  const cellSize = 25; // 下一个方块用小一点的单元格
  
  // 清空画布
  ctx.clearRect(0, 0, nextCanvas.value.width, nextCanvas.value.height);
  
  // 绘制虚线网格
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  
  for (let x = 0; x <= 4; x++) {
    ctx.beginPath();
    ctx.moveTo(x * cellSize, 0);
    ctx.lineTo(x * cellSize, 4 * cellSize);
    ctx.stroke();
  }
  
  for (let y = 0; y <= 4; y++) {
    ctx.beginPath();
    ctx.moveTo(0, y * cellSize);
    ctx.lineTo(4 * cellSize, y * cellSize);
    ctx.stroke();
  }
  
  ctx.setLineDash([]);
  
  // 计算居中位置
  const shapeWidth = shape[0].length * cellSize;
  const shapeHeight = shape.length * cellSize;
  const offsetX = (nextCanvas.value.width - shapeWidth) / 2;
  const offsetY = (nextCanvas.value.height - shapeHeight) / 2;
  
  // 绘制方块
  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col]) {
        const padding = 2;
        ctx.fillStyle = color;
        ctx.fillRect(
          offsetX + col * cellSize + padding,
          offsetY + row * cellSize + padding,
          cellSize - padding * 2,
          cellSize - padding * 2
        );
        
        // 高光
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.fillRect(
          offsetX + col * cellSize + padding,
          offsetY + row * cellSize + padding,
          cellSize - padding * 2,
          3
        );
      }
    }
  }
}

// 游戏循环
function gameLoop() {
  if (gameState.value === 'playing' && currentPiece) {
    if (!checkCollision(currentPiece.shape, currentPiece.x, currentPiece.y + 1)) {
      currentPiece.y++;
    } else {
      lockPiece();
    }
    draw();
  }
}

// 重置下落间隔
function resetDropInterval() {
  if (gameInterval) {
    clearInterval(gameInterval);
  }
  gameInterval = window.setInterval(gameLoop, dropInterval);
}

// 停止游戏
function stopGame() {
  if (gameInterval) {
    clearInterval(gameInterval);
    gameInterval = null;
  }
}

// 开始游戏
function startGame() {
  board = createBoard();
  currentPiece = randomPiece();
  
  // 生成下一个方块
  const types = Object.keys(SHAPES) as Array<keyof typeof COLORS>;
  const nextType = types[Math.floor(Math.random() * types.length)];
  const nextShape = SHAPES[nextType].map(row => [...row]);
  nextPiece = { type: nextType, shape: nextShape };
  
  gameState.value = 'playing';
  score.value = 0;
  level.value = 1;
  lines.value = 0;
  dropInterval = 1000;
  resetDropInterval();
  draw();
  drawNextPiece();
}

// 暂停游戏
function pauseGame() {
  if (gameState.value === 'playing') {
    gameState.value = 'paused';
    stopGame();
  } else if (gameState.value === 'paused') {
    gameState.value = 'playing';
    resetDropInterval();
  }
}

// 移动方块
function moveLeft() {
  if (currentPiece && gameState.value === 'playing') {
    if (!checkCollision(currentPiece.shape, currentPiece.x - 1, currentPiece.y)) {
      currentPiece.x--;
      draw();
    }
  }
}

function moveRight() {
  if (currentPiece && gameState.value === 'playing') {
    if (!checkCollision(currentPiece.shape, currentPiece.x + 1, currentPiece.y)) {
      currentPiece.x++;
      draw();
    }
  }
}

function moveDown() {
  if (currentPiece && gameState.value === 'playing') {
    if (!checkCollision(currentPiece.shape, currentPiece.x, currentPiece.y + 1)) {
      currentPiece.y++;
      score.value += 1;
      draw();
    }
  }
}

function rotate() {
  if (currentPiece && gameState.value === 'playing') {
    const rotated = rotatePiece(currentPiece.shape);
    if (!checkCollision(rotated, currentPiece.x, currentPiece.y)) {
      currentPiece.shape = rotated;
      draw();
    }
  }
}

// 键盘事件
function handleKeyDown(e: KeyboardEvent) {
  switch (e.key) {
    case 'ArrowLeft':
      moveLeft();
      break;
    case 'ArrowRight':
      moveRight();
      break;
    case 'ArrowDown':
      moveDown();
      break;
    case 'ArrowUp':
      rotate();
      break;
    case ' ':
      e.preventDefault();
      if (gameState.value === 'idle' || gameState.value === 'gameover') {
        startGame();
      } else {
        // 快速下落
        if (currentPiece && gameState.value === 'playing') {
          while (!checkCollision(currentPiece.shape, currentPiece.x, currentPiece.y + 1)) {
            currentPiece.y++;
            score.value += 2;
          }
          lockPiece();
          draw();
        }
      }
      break;
    case 'p':
    case 'P':
      pauseGame();
      break;
  }
}

onMounted(() => {
  console.log('[诊断] Vue 应用已挂载');
  console.log('[诊断] canvas:', canvas.value);
  console.log('[诊断] nextCanvas:', nextCanvas.value);
  window.addEventListener('keydown', handleKeyDown);
  window.dispatchEvent(new CustomEvent('vue-app-mounted'));
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
  stopGame();
});
</script>
