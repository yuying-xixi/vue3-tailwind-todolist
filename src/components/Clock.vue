<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue';

const now = ref(new Date());
let timer: number | null = null;

onMounted(() => {
  timer = window.setInterval(() => {
    now.value = new Date();
  }, 1000);
});

// 组件卸载时清除定时器，避免内存泄漏
onUnmounted(() => {
  if (timer) clearInterval(timer);
});

// 计算旋转角度
const secondDeg = computed(() => now.value.getSeconds() * 6); // 秒针每秒转6度
const minuteDeg = computed(() => now.value.getMinutes() * 6 + now.value.getSeconds() * 0.1);
const hourDeg = computed(() => (now.value.getHours() % 12) * 30 + now.value.getMinutes() * 0.5);

// 24小时制文字显示
const timeString = computed(() => {
  return now.value.toLocaleTimeString('en-GB', { hour12: true });
});
</script>

<template>
  <div class="flex flex-col items-center justify-center p-10 bg-slate-50 rounded-3xl shadow-inner">
    <!-- 时钟主体 -->
    <div class="relative w-72 h-72 bg-white border-10px border-slate-800 rounded-full shadow-2xl ring-8 ring-slate-200">
      <!-- 时钟刻度 -->
      <div class="absolute inset-0 p-4 text-slate-500 font-black text-xl">
        <span class="absolute top-2 left-1/2 -translate-x-1/2">12</span>
        <span class="absolute bottom-2 left-1/2 -translate-x-1/2">6</span>
        <span class="absolute left-4 top-1/2 -translate-y-1/2">9</span>
        <span class="absolute right-4 top-1/2 -translate-y-1/2">3</span>
      </div>

      <!-- 表盘 -->
      <div class="absolute top-1/2 left-1/2 w-3 h-3 bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2 z-50"></div>
      <div class="absolute top-1/2 left-1/2 w-6 h-6 bg-slate-800 rounded-full -translate-x-1/2 -translate-y-1/2 z-40"></div>

      <!-- 时针 -->
      <div 
        class="absolute bottom-1/2 left-1/2 w-2 h-20 bg-slate-800 origin-bottom -translate-x-1/2 rounded-full z-10 transition-transform duration-500"
        :style="{ transform: `translateX(-50%) rotate(${hourDeg}deg)` }"
      ></div>

      <!-- 分针 -->
      <div 
        class="absolute bottom-1/2 left-1/2 w-1.5 h-28 bg-slate-600 origin-bottom -translate-x-1/2 rounded-full z-20 transition-transform duration-500"
        :style="{ transform: `translateX(-50%) rotate(${minuteDeg}deg)` }"
      ></div>

      <!-- 秒针 -->
      <div 
        class="absolute bottom-1/2 left-1/2 w-0.5 h-32 bg-red-500 origin-bottom -translate-x-1/2 rounded-full z-30"
        :style="{ transform: `rotate(${secondDeg}deg)` }"
      ></div>

    </div>

    <!-- 时间显示 -->
    <div class="mt-8 px-6 py-2 bg-slate-800 text-white rounded-full font-mono text-xl tracking-widest shadow-lg">
      {{ timeString }}
    </div>
  </div>
</template>