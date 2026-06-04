<script setup name = "statusbar" lang="ts">
import { useTaskStore } from '@/stores/taskStore'

const taskStore = useTaskStore()


</script>

<template>
  <div
    class="
      relative
      w-full
      h-full
      bg-white
      rounded-2xl
      shadow-sm
      p-4
      overflow-hidden
    "
  >
    <!-- 坐标轴标题 -->
    <div
      class="
        absolute
        top-1
        left-1/2
        -translate-x-1/2
        z-20
        flex
        flex-col
        items-center
        pointer-events-none
      "
    >
      <span
        class="
          text-xs
          font-bold
          text-gray-700
          bg-white
          px-2
          rounded-full
        "
      >
        重要性
      </span>
      <span class="text-gray-400 text-xs">▲</span>
    </div>

    <div
      class="
        absolute
        right-1
        top-1/2
        -translate-y-1/2
        z-20
        flex
        items-center
        pointer-events-none
      "
    >
      <span
        class="
          text-xs
          font-bold
          text-gray-700
          bg-white
          px-2
          rounded-full
        "
      >
        紧迫性
      </span>

      <span class="text-gray-400 text-xs">▶</span>
    </div>

    <!-- 四象限 -->
    <div
      class="
        relative
        w-full
        h-full
        grid
        grid-cols-2
        grid-rows-2
        gap-2
      "
    >
      <!-- Q2 -->
      <div
        class="
          bg-sky-100
          border
          border-sky-200
          rounded-xl
          flex
          flex-col
          items-center
          justify-center
          text-center
          p-2
        "
      >
        <h3
          class="
            text-sm
            md:text-lg
            font-bold
            text-sky-900
          "
        >
          规划推进
        </h3>

        <p
          class="
            text-[10px]
            md:text-xs
            text-sky-700/70
            mt-1
          "
        >
          重要但不紧急{{ taskStore.mediumPriorityCount }}件
        </p>
        <select v-model.number="taskStore.showtodoItemId" class="
    mt-2
    w-full
    rounded-xl
    border border-slate-200
    bg-white
    px-3 py-2
    text-sm text-slate-700
    shadow-sm
    transition-all duration-200
    hover:border-blue-400
    focus:border-blue-500
    focus:outline-none
    focus:ring-2 focus:ring-blue-200
  ">
          <option :value=null>-- 请选择任务 --</option>
          <option
            v-for="task in taskStore.mediumPriorityTasks"
            :key="task.id"
            :value="task.id"
          >
            {{ task.title }}
          </option>
        </select>

      </div>

      <!-- Q1 -->
      <div
        class="
          bg-amber-100
          border
          border-amber-200
          rounded-xl
          flex
          flex-col
          items-center
          justify-center
          text-center
          p-2
        "
      >
        <h3
          class="
            text-sm
            md:text-lg
            font-bold
            text-amber-900
          "
        >
          紧急必做
        </h3>

        <p
          class="
            text-[10px]
            md:text-xs
            text-amber-700/70
            mt-1
          "
        >
          重要且紧急{{ taskStore.highPriorityCount }}件
        </p>
        <select
        v-model.number="taskStore.showtodoItemId" class="
    mt-2
    w-full
    rounded-xl
    border border-slate-200
    bg-white
    px-3 py-2
    text-sm text-slate-700
    shadow-sm
    transition-all duration-200
    hover:border-blue-400
    focus:border-blue-500
    focus:outline-none
    focus:ring-2 focus:ring-blue-200
  "
        >
          <option :value=null>-- 请选择任务 --</option>
          <option
            v-for="task in taskStore.highPriorityTasks"
            :key="task.id"
            :value="task.id"
          >
            {{ task.title }}
          </option>
        </select>
      </div>

      <!-- Q4 -->
      <div
        class="
          bg-emerald-100
          border
          border-emerald-200
          rounded-xl
          flex
          flex-col
          items-center
          justify-center
          text-center
          p-2
        "
      >
        <h3
          class="
            text-sm
            md:text-lg
            font-bold
            text-emerald-900
          "
        >
          选择完成
        </h3>

        <p
          class="
            text-[10px]
            md:text-xs
            text-emerald-700/70
            mt-1
          "
        >
          不重要不紧急{{ taskStore.normalPriorityCount }}件
        </p>
        <select
        v-model.number="taskStore.showtodoItemId" class="
    mt-2
    w-full
    rounded-xl
    border border-slate-200
    bg-white
    px-3 py-2
    text-sm text-slate-700
    shadow-sm
    transition-all duration-200
    hover:border-blue-400
    focus:border-blue-500
    focus:outline-none
    focus:ring-2 focus:ring-blue-200
  "
        >
          <option :value=null>-- 请选择任务 --</option>
          <option
            v-for="task in taskStore.normalPriorityTasks"
            :key="task.id"
            :value="task.id"
          >
            {{ task.title }}
          </option>
        </select>
      </div>

      <!-- Q3 -->
      <div
        class="
          bg-rose-100
          border
          border-rose-200
          rounded-xl
          flex
          flex-col
          items-center
          justify-center
          text-center
          p-2
        "
      >
        <h3
          class="
            text-sm
            md:text-lg
            font-bold
            text-rose-900
          "
        >
          快速处理
        </h3>

        <p
          class="
            text-[10px]
            md:text-xs
            text-rose-700/70
            mt-1
          "
        >
          不重要但紧急{{ taskStore.lowPriorityCount }}件
        </p>
        <select
        v-model.number="taskStore.showtodoItemId" class="
    mt-2
    w-full
    rounded-xl
    border border-slate-200
    bg-white
    px-3 py-2
    text-sm text-slate-700
    shadow-sm
    transition-all duration-200
    hover:border-blue-400
    focus:border-blue-500
    focus:outline-none
    focus:ring-2 focus:ring-blue-200
  "
        >
          <option :value=null>-- 请选择任务 --</option>
          <option
            v-for="task in taskStore.lowPriorityTasks"
            :key="task.id"
            :value="task.id"
          >
            {{ task.title }}
          </option>
        </select>
      </div>

      <!-- 十字线 -->
      <div
        class="
          absolute
          left-1/2
          top-0
          bottom-0
          border-l
          border-dashed
          border-gray-300
          -translate-x-1/2
          pointer-events-none
        "
      />

      <div
        class="
          absolute
          top-1/2
          left-0
          right-0
          border-t
          border-dashed
          border-gray-300
          -translate-y-1/2
          pointer-events-none
        "
      />
    </div>
  </div>
</template>