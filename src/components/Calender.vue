<template>
  <div
    class="w-full h-full min-h-0 bg-blue-100 p-4 rounded-2xl shadow-xl border border-gray-100 flex flex-col"
  >
    <!-- 日历头 -->
    <div class="text-center shrink-0 mb-4">
      <h2 class="text-2xl font-bold text-indigo-600">
        {{ currentDate }}
      </h2>

      <p class="text-gray-500 text-sm font-medium">
        {{ currentYear }}年{{ currentMonth + 1 }}月 · {{ currentDayOfWeek }}
      </p>
    </div>

    <hr class="mb-3 border-gray-200 shrink-0" />

    <!-- 当前查看月份 -->
    <div class="flex justify-between items-center mb-3 px-2 shrink-0">
      <span class="text-base font-bold text-gray-800">
        {{ viewYear }}年 {{ viewMonth + 1 }}月
      </span>
    </div>

    <!-- 日历区域 -->
    <div class="flex-1 flex flex-col min-h-0">
      <!-- 星期 -->
      <div class="grid grid-cols-7 shrink-0 mb-1">
        <div
          v-for="day in weekDays"
          :key="day"
          class="text-center text-xs font-semibold text-gray-500 py-1"
        >
          {{ day }}
        </div>
      </div>

      <!-- 日期 -->
      <div
        class="grid grid-cols-7 grid-rows-6 gap-1 flex-1 min-h-0"
      >
        <div
          v-for="(item, index) in calendarDays"
          :key="index"
          class="flex items-center justify-center min-w-0 min-h-0"
        >
          <div
            :class="[
              'w-full h-full flex items-center justify-center rounded-lg text-sm transition-colors',
              item.isCurrentMonth
                ? 'text-gray-700 hover:bg-gray-100'
                : 'text-gray-400',
              item.isToday
                ? 'bg-indigo-600 text-white font-bold'
                : ''
            ]"
          >
            {{ item.date }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const today = new Date()

const currentYear = today.getFullYear()
const currentMonth = today.getMonth()
const currentDate = today.getDate()

const currentDayOfWeek = today.toLocaleDateString(
  'zh-CN',
  {
    weekday: 'long'
  }
)

const viewYear = ref(currentYear)
const viewMonth = ref(currentMonth)

const weekDays = ['一', '二', '三', '四', '五', '六', '日']

const calendarDays = computed(() => {
  const days: {
    date: number
    isCurrentMonth: boolean
    isToday: boolean
  }[] = []

  const firstDay = new Date(
    viewYear.value,
    viewMonth.value,
    1
  ).getDay()

  const daysInMonth = new Date(
    viewYear.value,
    viewMonth.value + 1,
    0
  ).getDate()

  const daysInPrevMonth = new Date(
    viewYear.value,
    viewMonth.value,
    0
  ).getDate()

  // 周一作为一周第一天
  const offset = firstDay === 0 ? 6 : firstDay - 1

  // 上个月补位
  for (let i = offset; i > 0; i--) {
    days.push({
      date: daysInPrevMonth - i + 1,
      isCurrentMonth: false,
      isToday: false
    })
  }

  // 当前月
  for (let date = 1; date <= daysInMonth; date++) {
    days.push({
      date,
      isCurrentMonth: true,
      isToday:
        date === currentDate &&
        viewMonth.value === currentMonth &&
        viewYear.value === currentYear
    })
  }

  // 下个月补满42格
  let nextMonthDate = 1

  while (days.length < 42) {
    days.push({
      date: nextMonthDate++,
      isCurrentMonth: false,
      isToday: false
    })
  }

  return days
})
</script>