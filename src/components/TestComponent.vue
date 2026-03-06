<template>
  <div class="test">
    <h2>测试组件</h2>
    <p>如果你能看到这行文字，说明组件加载正常！</p>
    <button @click="count++">点击计数: {{ count }}</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const count = ref(0);

console.log('TestComponent loaded');
</script>

<style scoped>
.test {
  background: rgba(255, 255, 255, 0.1);
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  color: white;
}

.test h2 {
  margin-bottom: 10px;
}

.test p {
  margin-bottom: 20px;
}

.test button {
  padding: 10px 20px;
  font-size: 16px;
  background: #4ecdc4;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.test button:hover {
  background: #3dbdb5;
}
</style>
