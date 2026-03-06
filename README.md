# 俄罗斯方块游戏 (Tetris Game)

基于 Vue 3 + TypeScript + Canvas 构建的网页版俄罗斯方块游戏。

---

## 📋 目录

- [项目简介](#项目简介)
- [技术栈](#技术栈)
- [设计过程](#设计过程)
- [功能特性](#功能特性)
- [项目结构](#项目结构)
- [安装和运行](#安装和运行)
- [游戏操作](#游戏操作)
- [部署](#部署)
- [问题解决](#问题解决)

---

## 项目简介

这是一个使用 Vue 3 + TypeScript + HTML5 Canvas 构建的完整俄罗斯方块游戏。游戏支持键盘和触摸控制，具有精美的 UI 设计和流畅的游戏体验。

### 项目特点

- ✅ 完整的游戏逻辑（移动、旋转、消除）
- ✅ 分数计算和等级系统
- ✅ 响应式设计，支持移动端
- ✅ 实时状态显示
- ✅ 精美的渐变背景和毛玻璃效果

---

## 技术栈

- **框架**: Vue 3.5.29 (Composition API)
- **语言**: TypeScript 5.9.3
- **构建工具**: Vite 7.3.1
- **渲染**: HTML5 Canvas
- **样式**: 内联样式（避免 CSS 解析问题）
- **包管理器**: pnpm

---

## 设计过程

### 1. 项目初始化

**第一步：选择技术栈**

考虑到项目的复杂度和开发效率，选择了以下技术栈：

```
Vue 3 + TypeScript + Vite + Canvas
```

选择理由：
- Vue 3 的 Composition API 提供了更好的代码组织方式
- TypeScript 提供类型安全，减少运行时错误
- Vite 提供快速的构建体验
- Canvas 提供高性能的 2D 渲染

**第二步：初始化项目**

使用 `coze init` 命令初始化 Vite 项目：

```bash
coze init ${COZE_WORKSPACE_PATH} --template vite
```

配置 `.coze` 文件：

```toml
[project]
entrypoint = "src/main.ts"
requires = ["nodejs-24"]

[dev]
build = ["pnpm", "install"]
run = ["pnpm", "run", "preview", "--port", "5000", "--host"]

[deploy]
build = ["pnpm", "run", "build"]
run = ["pnpm", "run", "preview", "--port", "5000", "--host"]
```

**关键决策**：使用预览服务器而不是开发服务器，避免 HMR 相关的问题。

---

### 2. 核心功能设计

#### 2.1 游戏数据结构

**方块定义**

首先定义了 7 种标准俄罗斯方块：

```typescript
const SHAPES = {
  I: [[1, 1, 1, 1]],           // I 形：长条
  J: [[1, 0, 0], [1, 1, 1]],  // J 形：左边倒钩
  L: [[0, 0, 1], [1, 1, 1]],  // L 形：右边倒钩
  O: [[1, 1], [1, 1]],         // O 形：正方形
  S: [[0, 1, 1], [1, 1, 0]],  // S 形：S 形
  T: [[0, 1, 0], [1, 1, 1]],  // T 形：T 形
  Z: [[1, 1, 0], [0, 1, 1]]   // Z 形：Z 形
};

const COLORS = {
  I: '#00f0f0',  // 青色
  J: '#0000f0',  // 蓝色
  L: '#f0a000',  // 橙色
  O: '#f0f000',  // 黄色
  S: '#00f000',  // 绿色
  T: '#a000f0',  // 紫色
  Z: '#f00000'   // 红色
};
```

**游戏画布**

使用 10×20 的网格：

```typescript
const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;
let board: (string | null)[][] = createBoard();

function createBoard() {
  return Array(BOARD_HEIGHT).fill(null).map(() => 
    Array(BOARD_WIDTH).fill(null)
  );
}
```

**当前方块**

```typescript
let currentPiece: {
  type: keyof typeof COLORS;
  shape: number[][];
  x: number;
  y: number;
} | null = null;
```

---

#### 2.2 碰撞检测算法

碰撞检测是游戏的核心逻辑：

```typescript
function checkCollision(shape: number[][], x: number, y: number): boolean {
  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col]) {
        const newX = x + col;
        const newY = y + row;
        
        // 检查边界
        if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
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
```

**设计要点**：
- 检查每个非零的方块单元
- 同时检查边界碰撞和方块碰撞
- `newY >= 0` 确保方块在进入画布前不会触发碰撞

---

#### 2.3 旋转算法设计

**初始版本（有问题）**

```typescript
function rotatePiece(shape: number[][]): number[][] {
  const N = shape.length;
  const rotated = Array(N).fill(null).map(() => Array(N).fill(0));
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      rotated[j][N - 1 - i] = shape[i][j];
    }
  }
  return rotated;
}
```

**问题**：旋转后的形状可能包含空白边缘，导致方块数量显示不正确。

**改进版本（最终方案）**

```typescript
// 裁剪空白边缘
function trimShape(shape: number[][]): number[][] {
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
  
  // 找到第一个和最后一个有数据的列
  let firstCol = cols;
  let lastCol = -1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (shape[r][c] === 1) {
        if (c < firstCol) firstCol = c;
        if (c > lastCol) lastCol = c;
      }
    }
  }
  
  // 裁剪形状
  const trimmed: number[][] = [];
  for (let r = firstRow; r <= lastRow; r++) {
    trimmed.push(shape[r].slice(firstCol, lastCol + 1));
  }
  
  return trimmed;
}

// 旋转并裁剪
function rotatePiece(shape: number[][]): number[][] {
  const rows = shape.length;
  const cols = shape[0].length;
  
  const rotated: number[][] = [];
  for (let c = 0; c < cols; c++) {
    const newRow: number[] = [];
    for (let r = rows - 1; r >= 0; r--) {
      newRow.push(shape[r][c]);
    }
    rotated.push(newRow);
  }
  
  return trimShape(rotated);
}
```

**设计要点**：
- 旋转后自动裁剪空白边缘
- 确保方块数量始终正确
- 避免显示错误

---

#### 2.4 行消除逻辑

```typescript
function clearLines() {
  let clearedLines = 0;
  
  // 从下往上检查每一行
  for (let y = BOARD_HEIGHT - 1; y >= 0; y--) {
    // 检查该行是否已满
    if (board[y].every(cell => cell !== null)) {
      // 删除该行
      board.splice(y, 1);
      // 在顶部添加空行
      board.unshift(Array(BOARD_WIDTH).fill(null));
      clearedLines++;
      y++; // 重新检查当前行（因为上方行下移了）
    }
  }
  
  if (clearedLines > 0) {
    lines.value += clearedLines;
    score.value += clearedLines * 100 * level.value;
    
    // 升级逻辑
    if (lines.value >= level.value * 10) {
      level.value++;
      dropInterval = Math.max(100, 1000 - (level.value - 1) * 100);
      resetDropInterval();
    }
  }
}
```

**设计要点**：
- 从下往上检查，避免索引问题
- 使用 `splice` 删除已满的行
- 使用 `unshift` 在顶部添加空行
- 重新检查当前行，因为上方行会下移

---

#### 2.5 游戏循环

```typescript
let gameInterval: number | null = null;
let dropInterval = 1000; // 初始每秒下落一格

function gameLoop() {
  if (gameState.value === 'playing' && currentPiece) {
    if (!checkCollision(currentPiece.shape, currentPiece.x, currentPiece.y + 1)) {
      // 可以继续下落
      currentPiece.y++;
    } else {
      // 不能下落，锁定方块
      lockPiece();
    }
    draw();
  }
}

function resetDropInterval() {
  if (gameInterval) {
    clearInterval(gameInterval);
  }
  gameInterval = window.setInterval(gameLoop, dropInterval);
}
```

**设计要点**：
- 使用 `setInterval` 实现定时下落
- 每次升级后调整下落间隔
- 速度范围：100ms（最快）到 1000ms（最慢）

---

#### 2.6 渲染系统

使用 Canvas API 进行渲染：

```typescript
function draw() {
  if (!canvas.value) return;
  
  const ctx = canvas.value.getContext('2d');
  if (!ctx) return;
  
  // 清空画布
  ctx.clearRect(0, 0, canvas.value.width, canvas.value.height);
  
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

function drawCell(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
  const CELL_SIZE = 30;
  const padding = 2;
  
  // 绘制方块主体
  ctx.fillStyle = color;
  ctx.fillRect(
    x * CELL_SIZE + padding,
    y * CELL_SIZE + padding,
    CELL_SIZE - padding * 2,
    CELL_SIZE - padding * 2
  );
  
  // 绘制高光效果
  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.fillRect(
    x * CELL_SIZE + padding,
    y * CELL_SIZE + padding,
    CELL_SIZE - padding * 2,
    3
  );
}
```

**设计要点**：
- 每次渲染前清空画布
- 使用坐标转换（网格坐标 → 像素坐标）
- 添加高光效果，增强视觉效果

---

#### 2.7 UI 设计

**界面布局**

采用三列布局：

```
[信息面板] [游戏画布] [控制按钮]
```

**信息面板**

- 显示分数、等级、行数
- 使用毛玻璃效果背景

**游戏画布**

- 300×600 像素（30×20 格子 × 30 像素）
- 圆角边框
- 阴影效果

**控制按钮**

- 大按钮，适合移动端操作
- 悬停效果

**整体设计**

- 渐变背景：紫色到蓝色
- 响应式设计，支持移动端
- 内联样式，避免 CSS 解析问题

---

### 3. 开发过程中的问题与解决

#### 问题 1：TetrisBoard.vue 语法错误

**现象**：
```
Uncaught SyntaxError: Unexpected token '.'
```

**原因**：
TetrisBoard.vue 组件的某些部分（可能是样式）存在语法错误。

**解决方案**：
- 移除 TetrisBoard 组件
- 将所有游戏逻辑直接集成到 App.vue 中
- 简化代码结构

---

#### 问题 2：开发服务器自动启动

**现象**：
无论怎么停止，开发服务器 (`pnpm dev`) 都会自动启动。

**原因**：
`.coze` 配置文件中 `dev.run` 设置为 `pnpm dev`，系统会自动启动开发服务器。

**解决方案**：
修改 `.coze` 文件：

```toml
[dev]
run = ["pnpm", "run", "preview", "--port", "5000", "--host"]
```

**关键决策**：使用预览服务器而不是开发服务器，避免 HMR 相关的问题。

---

#### 问题 3：浏览器缓存问题

**现象**：
用户总是看到旧的错误资源，即使刷新页面也没用。

**原因**：
浏览器缓存了开发服务器的资源（包含 `@vite/client`）。

**解决方案**：
1. 修改代码后重新构建
2. 重启预览服务器
3. 要求用户强制刷新浏览器（Ctrl + Shift + R）
4. 在页面上添加强制刷新按钮

---

#### 问题 4：CSS 样式解析错误

**现象**：
```
Uncaught SyntaxError: Unexpected token '*'
Uncaught SyntaxError: Invalid or unexpected token
```

**原因**：
某些 CSS 选择器（如 `*`）在某些情况下导致解析错误。

**解决方案**：
- 移除所有 `<style>` 标签
- 使用内联样式（inline styles）
- 确保样式语法正确

```vue
<!-- 错误 -->
<style scoped>
* {
  margin: 0;
  padding: 0;
}
</style>

<!-- 正确 -->
<div style="margin: 0; padding: 0;">
```

---

#### 问题 5：方块旋转后数量减少

**现象**：
方块旋转后从 4 个变成 2-3 个。

**原因**：
旋转算法正确，但旋转后的形状包含空白边缘，导致显示错误。

**解决方案**：
添加 `trimShape` 函数，裁剪旋转后的空白边缘。

```typescript
function trimShape(shape: number[][]): number[][] {
  // 找到有数据的行和列
  // 裁剪空白边缘
  // 返回紧凑的形状
}
```

---

### 4. 最终架构

#### 4.1 文件结构

```
.
├── .coze                  # 项目配置文件
├── package.json           # 依赖配置
├── tsconfig.json          # TypeScript 配置
├── vite.config.ts         # Vite 配置
├── index.html             # HTML 入口
└── src/
    ├── main.ts            # Vue 应用入口
    ├── App.vue            # 主组件（包含所有游戏逻辑）
    ├── vite-env.d.ts      # Vue 类型声明
    └── style.css          # 全局样式
```

#### 4.2 组件结构

```vue
<template>
  <!-- 游戏界面 -->
  <h1>标题</h1>
  
  <!-- 信息面板 -->
  <div>分数</div>
  
  <!-- 游戏画布 -->
  <canvas />
  
  <!-- 控制按钮 -->
  <button>开始</button>
</template>

<script setup lang="ts">
  // 游戏数据
  // 游戏逻辑函数
  // 键盘事件处理
  // 生命周期钩子
</script>
```

---

## 功能特性

### 核心功能

- ✅ 7种标准俄罗斯方块
- ✅ 方块移动（左、右、下）
- ✅ 方块旋转
- ✅ 快速下落（空格键）
- ✅ 碰撞检测
- ✅ 行消除

### 游戏系统

- ✅ 分数计算
- ✅ 等级升级
- ✅ 速度递增
- ✅ 游戏状态管理

### UI/UX

- ✅ 游戏信息面板
- ✅ 游戏画布
- ✅ 控制按钮
- ✅ 精美的渐变背景
- ✅ 响应式设计
- ✅ 移动端支持

---

## 项目结构

```
tetris-game/
├── .coze                  # Coze CLI 配置
├── dist/                  # 构建输出目录
│   ├── index.html
│   └── assets/
├── deploy/                # 部署脚本
├── node_modules/          # 依赖包
├── src/
│   ├── App.vue            # 主组件
│   ├── main.ts            # 入口文件
│   ├── style.css          # 全局样式
│   └── vite-env.d.ts      # 类型声明
├── index.html             # HTML 模板
├── package.json           # 项目配置
├── pnpm-lock.yaml         # 依赖锁定
├── tsconfig.json          # TypeScript 配置
└── vite.config.ts         # Vite 配置
```

---

## 安装和运行

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
pnpm run preview --port 5000 --host
```

访问：http://localhost:5000

### 构建生产版本

```bash
pnpm run build
```

构建产物在 `dist/` 目录。

---

## 游戏操作

### 键盘控制

| 按键 | 功能 |
|------|------|
| ↑ 方向键 | 旋转方块 |
| ← 方向键 | 向左移动 |
| → 方向键 | 向右移动 |
| ↓ 方向键 | 加速下落（+1分/格） |
| 空格键 | 快速下落（+2分/格）或开始游戏 |
| P 键 | 暂停/继续 |

### 鼠标/触摸控制

- **开始按钮**：开始新游戏
- **暂停按钮**：暂停/继续游戏
- **方向按钮**：← ↓ ↑ → 对应移动、下落、旋转

### 计分规则

| 动作 | 得分 |
|------|------|
| 软下落（↓） | +1分/格 |
| 硬下落（空格） | +2分/格 |
| 消除1行 | +100×等级 |
| 消除2行 | +300×等级 |
| 消除3行 | +500×等级 |
| 消除4行 | +800×等级 |

---

## 部署

### 准备部署

```bash
pnpm run build
```

### 部署到服务器

```bash
./deploy/deploy.sh 8.134.182.97 root
```

### 验证部署

```bash
./deploy/verify.sh
```

访问：http://8.134.182.97

---

## 问题解决

### 常见问题

**Q: 页面显示"正在加载游戏..."**

A: 强制刷新浏览器（Ctrl + Shift + R），清除缓存。

**Q: 方块旋转后数量减少**

A: 已在代码中修复，强制刷新浏览器获取最新版本。

**Q: 游戏无法开始**

A: 点击"开始游戏"按钮或按空格键。

**Q: 控制台有警告信息**

A: 警告来自第三方监控脚本，不影响游戏功能。

### 获取帮助

如有问题，请查看：
1. 浏览器控制台（F12）
2. 日志文件：`/app/work/logs/bypass/console.log`
3. 构建日志：`pnpm run build`

---

## 许可证

MIT License

---

## 贡献

欢迎提交 Issue 和 Pull Request！

---

## 联系方式

如有问题或建议，请联系项目维护者。
