<template>
  <div class="tetris-game">
    <div class="game-info">
      <div class="info-panel">
        <h3>分数</h3>
        <p>{{ score }}</p>
      </div>
      <div class="info-panel">
        <h3>等级</h3>
        <p>{{ level }}</p>
      </div>
      <div class="info-panel">
        <h3>行数</h3>
        <p>{{ lines }}</p>
      </div>
    </div>

    <div class="board-container">
      <canvas ref="canvas" class="game-board" />
      
      <div v-if="gameState === 'idle'" class="overlay">
        <div class="overlay-content">
          <h2>俄罗斯方块</h2>
          <p>按空格键或点击开始按钮开始游戏</p>
          <button @click="startGame" class="start-btn">开始游戏</button>
        </div>
      </div>
      
      <div v-if="gameState === 'paused'" class="overlay">
        <div class="overlay-content">
          <h2>游戏暂停</h2>
          <button @click="pauseGame" class="start-btn">继续游戏</button>
        </div>
      </div>
      
      <div v-if="gameState === 'gameover'" class="overlay">
        <div class="overlay-content">
          <h2>游戏结束</h2>
          <p>最终分数: {{ score }}</p>
          <button @click="startGame" class="start-btn">重新开始</button>
        </div>
      </div>
    </div>

    <div class="controls">
      <button @click="startGame" class="control-btn">开始</button>
      <button @click="pauseGame" class="control-btn">暂停</button>
      <div class="mobile-controls">
        <button @click="moveLeft" class="control-btn">←</button>
        <button @click="rotate" class="control-btn">↑</button>
        <button @click="moveRight" class="control-btn">→</button>
        <button @click="moveDown" class="control-btn">↓</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useTetris } from '../composables/useTetris';
import { BOARD_WIDTH, BOARD_HEIGHT, TETROMINO_COLORS } from '../types/tetris';

const CELL_SIZE = 30;

const {
  gameState,
  board,
  currentPiece,
  score,
  level,
  lines,
  startGame,
  pauseGame,
  moveLeft,
  moveRight,
  moveDown,
  rotate,
  hardDrop,
  handleKeyDown,
} = useTetris();

const canvas = ref<HTMLCanvasElement | null>(null);

// 绘制游戏
function draw() {
  if (!canvas.value) return;
  
  const ctx = canvas.value.getContext('2d');
  if (!ctx) return;

  // 清空画布
  ctx.clearRect(0, 0, canvas.value.width, canvas.value.height);

  // 绘制背景网格
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= BOARD_WIDTH; x++) {
    ctx.beginPath();
    ctx.moveTo(x * CELL_SIZE, 0);
    ctx.lineTo(x * CELL_SIZE, BOARD_HEIGHT * CELL_SIZE);
    ctx.stroke();
  }
  for (let y = 0; y <= BOARD_HEIGHT; y++) {
    ctx.beginPath();
    ctx.moveTo(0, y * CELL_SIZE);
    ctx.lineTo(BOARD_WIDTH * CELL_SIZE, y * CELL_SIZE);
    ctx.stroke();
  }

  // 绘制已锁定的方块
  for (let y = 0; y < BOARD_HEIGHT; y++) {
    for (let x = 0; x < BOARD_WIDTH; x++) {
      if (board.value[y][x]) {
        drawCell(ctx, x, y, board.value[y][x]!);
      }
    }
  }

  // 绘制当前方块
  if (currentPiece.value) {
    const { shape, x, y, type } = currentPiece.value;
    const color = TETROMINO_COLORS[type];

    for (let row = 0; row < shape.length; row++) {
      for (let col = 0; col < shape[row].length; col++) {
        if (shape[row][col]) {
          drawCell(ctx, x + col, y + row, color);
        }
      }
    }
  }
}

// 绘制单个单元格
function drawCell(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string
) {
  const padding = 2;
  ctx.fillStyle = color;
  ctx.fillRect(
    x * CELL_SIZE + padding,
    y * CELL_SIZE + padding,
    CELL_SIZE - padding * 2,
    CELL_SIZE - padding * 2
  );

  // 添加高光效果
  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.fillRect(
    x * CELL_SIZE + padding,
    y * CELL_SIZE + padding,
    CELL_SIZE - padding * 2,
    3
  );
}

// 动画循环
function gameLoop() {
  draw();
  requestAnimationFrame(gameLoop);
}

onMounted(() => {
  // 设置画布尺寸
  if (canvas.value) {
    canvas.value.width = BOARD_WIDTH * CELL_SIZE;
    canvas.value.height = BOARD_HEIGHT * CELL_SIZE;
  }

  // 添加键盘事件监听
  window.addEventListener('keydown', handleKeyDown);

  // 开始动画循环
  gameLoop();
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
});
</script>

<style scoped>
.tetris-game {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 20px;
}

.game-info {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.info-panel {
  background: rgba(0, 0, 0, 0.3);
  padding: 15px 20px;
  border-radius: 8px;
  text-align: center;
  min-width: 100px;
}

.info-panel h3 {
  margin: 0 0 10px 0;
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
}

.info-panel p {
  margin: 0;
  color: white;
  font-size: 24px;
  font-weight: bold;
}

.board-container {
  position: relative;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.game-board {
  display: block;
  background: rgba(0, 0, 0, 0.2);
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
}

.overlay-content {
  text-align: center;
  color: white;
}

.overlay-content h2 {
  font-size: 32px;
  margin: 0 0 15px 0;
}

.overlay-content p {
  font-size: 18px;
  margin: 0 0 20px 0;
  opacity: 0.8;
}

.start-btn {
  padding: 12px 30px;
  font-size: 18px;
  background: rgba(102, 126, 234, 0.8);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}

.start-btn:hover {
  background: rgba(102, 126, 234, 1);
}

.controls {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  justify-content: center;
}

.mobile-controls {
  display: flex;
  gap: 10px;
}

.control-btn {
  width: 60px;
  height: 60px;
  font-size: 24px;
  border: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
  cursor: pointer;
  transition: background 0.2s;
}

.control-btn:active {
  background: rgba(255, 255, 255, 0.4);
}

@media (max-width: 768px) {
  .mobile-controls {
    display: flex;
    flex-direction: column;
  }
  
  .tetris-game {
    padding: 10px;
  }
  
  .game-board {
    max-width: 100%;
  }
}
</style>
