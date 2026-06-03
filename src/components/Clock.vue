<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'

const now = ref(new Date())

let timer: number | null = null

onMounted(() => {
  timer = window.setInterval(() => {
    now.value = new Date()
  }, 1000)
})

onUnmounted(() => {
  if (timer !== null) {
    clearInterval(timer)
  }
})

const secondDeg = computed(() => now.value.getSeconds() * 6)

const minuteDeg = computed(
  () =>
    now.value.getMinutes() * 6 +
    now.value.getSeconds() * 0.1
)

const hourDeg = computed(
  () =>
    (now.value.getHours() % 12) * 30 +
    now.value.getMinutes() * 0.5
)

const timeString = computed(() =>
  now.value.toLocaleTimeString('zh-CN', {
    hour12: false
  })
)
</script>

<template>
  <div
    class="w-full h-full flex flex-col bg-slate-50 rounded-3xl shadow-inner p-4"
  >
    <!-- 表盘区域 -->
    <div
      class="flex-1 flex items-center justify-center min-h-0"
    >
      <div
        class="relative aspect-square h-full max-h-full bg-white border-4 border-slate-800 rounded-full shadow-2xl ring-4 ring-slate-200"
      >
        <!-- 数字 -->
        <div
          class="absolute inset-0 text-[clamp(0.75rem,2vw,1.25rem)] font-bold text-slate-500"
        >
          <span
            class="absolute top-[6%] left-1/2 -translate-x-1/2"
          >
            12
          </span>

          <span
            class="absolute bottom-[6%] left-1/2 -translate-x-1/2"
          >
            6
          </span>

          <span
            class="absolute left-[8%] top-1/2 -translate-y-1/2"
          >
            9
          </span>

          <span
            class="absolute right-[8%] top-1/2 -translate-y-1/2"
          >
            3
          </span>
        </div>

        <!-- 时针 -->
        <div
          class="absolute bottom-1/2 left-1/2 w-[3%] bg-slate-800 origin-bottom rounded-full z-10"
          :style="{
            height: '28%',
            transform: `translateX(-50%) rotate(${hourDeg}deg)`
          }"
        />

        <!-- 分针 -->
        <div
          class="absolute bottom-1/2 left-1/2 w-[2%] bg-slate-600 origin-bottom rounded-full z-20"
          :style="{
            height: '40%',
            transform: `translateX(-50%) rotate(${minuteDeg}deg)`
          }"
        />

        <!-- 秒针 -->
        <div
          class="absolute bottom-1/2 left-1/2 w-[1%] bg-red-500 origin-bottom rounded-full z-30"
          :style="{
            height: '46%',
            transform: `translateX(-50%) rotate(${secondDeg}deg)`
          }"
        />

        <!-- 中心圆 -->
        <div
          class="absolute top-1/2 left-1/2 w-[6%] h-[6%] bg-slate-800 rounded-full -translate-x-1/2 -translate-y-1/2 z-40"
        />

        <div
          class="absolute top-1/2 left-1/2 w-[3%] h-[3%] bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2 z-50"
        />
      </div>
    </div>

    <!-- 数字时间 -->
    <div
      class="mt-4 shrink-0 flex justify-center"
    >
      <div
        class="px-4 py-2 bg-slate-800 text-white rounded-full font-mono text-[clamp(0.75rem,2vw,1.25rem)] tracking-widest shadow-lg"
      >
        {{ timeString }}
      </div>
    </div>
  </div>
</template>