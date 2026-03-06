<template>
  <div class="test-app">
    <h1>🎮 俄罗斯方块测试</h1>
    <div class="test-content">
      <p>计数器: {{ count }}</p>
      <button @click="count++">增加</button>
      <button @click="count = 0">重置</button>
    </div>
    <div class="info">
      <p>Vue 版本: 3.x</p>
      <p>状态: ✅ 正常运行</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const count = ref(0);

console.log('TestApp component loaded');
</script>

<style scoped>
.test-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
}

.test-app h1 {
  font-size: 48px;
  margin-bottom: 30px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.test-content {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 30px;
  text-align: center;
  margin-bottom: 20px;
}

.test-content p {
  font-size: 24px;
  margin-bottom: 20px;
}

.test-content button {
  padding: 12px 30px;
  font-size: 18px;
  border: none;
  border-radius: 8px;
  background: #4ecdc4;
  color: white;
  cursor: pointer;
  margin: 0 10px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.test-content button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.info {
  text-align: center;
  font-size: 14px;
  opacity: 0.8;
}

.info p {
  margin: 5px 0;
}
</style>
