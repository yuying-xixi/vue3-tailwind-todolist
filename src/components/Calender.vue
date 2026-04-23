<template>
  <div class="max-w-md bg-blue-100 mx-auto mt-10 p-6 rounded-2xl shadow-xl border border-gray-100">

     <!-- 日历头 -->
      <div class="text-center mb-6">
              <h2 class="text-4xl font-bold text-indigo-600">{{ currentDate }}</h2>
      
      <p class="text-gray-500 uppercase tracking-wide text-sm font-medium">
        {{ currentYear }}年{{ currentMonth + 1 }}月 · {{ currentDayOfWeek }}
      </p>

      </div>

      <hr class="mb-6 border-gray-100" />

     <div class="flex justify-between items-center mb-4 px-2">
      <span class="text-lg font-bold text-gray-800">
        {{ viewYear }}年 {{ viewMonth + 1 }}月
      </span>
    </div>

      <!-- 日历主体 -->
    <div class="grid grid-cols-7 gap-1 text-center">
      <div v-for="day in ['一', '二', '三', '四', '五', '六', '日']" :key="day" 
           class="text-xs font-semibold text-gray-400 py-2">
        {{ day }}
      </div>

      <div v-for="(date, index) in calendarDays" :key="index" class="aspect-square flex items-center justify-center">
        <div v-if="date" 
             :class="[
               'w-10 h-10 flex items-center justify-center rounded-full transition-all cursor-default',
               isToday(date) 
                 ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-200' 
                 : 'text-gray-700 hover:bg-gray-100'
             ]">
          {{ date }}
        </div>
      </div>
    </div>


  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// 获取当前日期信息
const today = new Date();
const currentYear = today.getFullYear();// 获取今天年份
const currentMonth = today.getMonth(); // 0-11 获取今天月份
const currentDate = today.getDate(); // 1-31 获取今天日期
const currentDayOfWeek = today.toLocaleDateString('zh-CN', { weekday: 'long' });

// 响应式数据：用于切换月份（默认显示本月）
const viewYear = ref(currentYear);
const viewMonth = ref(currentMonth);

// 计算属性：生成日历矩阵
const calendarDays = computed(() => {
  const days = [];
  // 获取本月第一天是星期几 (0是周日, 1是周一...)
  const firstDayOfMonth = new Date(viewYear.value, viewMonth.value, 1).getDay();
  // 获取本月总天数,0代表上个月最后一天
  const daysInMonth = new Date(viewYear.value, viewMonth.value + 1, 0).getDate();
  // 获取上月总天数
  const daysInPrevMonth = new Date(viewYear.value, viewMonth.value, 0).getDate();

  // 填充前面的空白（如果第一天是周二，前面留1个空位;周三留2个空位,周四留3个空位）
  for (let i = 0; i < firstDayOfMonth-1; i++) {
    let date = daysInPrevMonth - (firstDayOfMonth -2 - i);
    days.push(date);
  }

  // 填充实际日期
  for (let date = 1; date <= daysInMonth; date++) {
    days.push(date);
  }

  // 填充后面的空白（如果最后一天是周五，后面留2个空位;周六留1个空位,周日留0个空位）
  const lastDayOfMonth = new Date(viewYear.value, viewMonth.value, daysInMonth).getDay();
  for (let i = lastDayOfMonth; i < 7; i++) {
    let date = i - lastDayOfMonth + 1;
    days.push(date);
  }
  
  return days;
});

// 判断是否为“今天”的逻辑
const isToday = (date:any) => {
  return (
    date === currentDate &&
    viewMonth.value === currentMonth &&
    viewYear.value === currentYear
  );
};

</script>