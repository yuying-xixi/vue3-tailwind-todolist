<!-- 待办事项状态栏 -->
<template>
  <div
    class="
      w-full
      bg-cyan-100
      rounded-2xl
      shadow-inner
      border
      border-cyan-200
      p-4
    "
  >
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">

      <!-- 表单区域 -->
      <div class="md:col-span-3 space-y-4">

        <!-- 任务名称 -->
        <div class="flex items-center gap-3">
            <label class="
                basis-20
                shrink-0
                text-right
                text-gray-700
                font-medium
                text-sm
            ">任务名称</label>
            <input
            v-model="title"
            type="text"
            placeholder="请输入待办事项标题"
            class="
              flex-1
              rounded-lg
              border
              border-gray-300
              bg-white
              px-4
              py-2
              text-sm
              text-gray-700
              shadow-sm
              focus:border-indigo-500
              focus:outline-none
              focus:ring-2
              focus:ring-indigo-100
            "
          />
        </div>

        <!-- 开始日期 -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div class="flex items-center gap-3">
            <label
              class="
                basis-20
                shrink-0
                text-right
                text-gray-700
                font-medium
                text-sm
              "
            >
              开始日期
            </label>

            <input
            v-model="startDate"
              type="date"
              class="
                w-full
                rounded-lg
                border
                border-gray-300
                bg-white
                px-3
                py-1.5
                text-sm
                text-gray-700
                shadow-sm
                focus:border-indigo-500
                focus:outline-none
                focus:ring-2
                focus:ring-indigo-100
              "
            />
          </div>

          <div
            class="
              hidden
              sm:block
              text-sm
              font-semibold
              text-gray-700
            "
          >
            状态栏
          </div>
        </div>

        <!-- 截止日期 -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div class="flex items-center gap-3">
            <label
              class="
                basis-20
                shrink-0
                text-right
                text-gray-700
                font-medium
                text-sm
              "
            >
              截止日期
            </label>

            <input
              v-model="endDate"
              type="date"
              class="
                w-full
                rounded-lg
                border
                border-gray-300
                bg-white
                px-3
                py-1.5
                text-sm
                text-gray-700
                shadow-sm
                focus:border-indigo-500
                focus:outline-none
                focus:ring-2
                focus:ring-indigo-100
              "
            />
          </div>
<!-- 状态选择 -->
          <div class="flex items-center gap-3">
            <label class="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="status"
                value="completed"
                v-model="status"
                class="
                  h-4
                  w-4
                  text-indigo-600
                  border-gray-300
                "
              />

              <span
                class="
                  inline-flex
                  items-center
                  px-4
                  py-1
                  rounded-lg
                  bg-orange-100
                  border
                  border-orange-200
                  text-sm
                  font-medium
                  text-orange-800
                "
              >
                已完成
              </span>
            </label>
          </div>
        </div>

        <!-- 重要程度 -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div class="flex items-center gap-3">
            <label
              class="
                basis-20
                shrink-0
                text-right
                text-gray-700
                font-medium
                text-sm
              "
            >
              重要程度
            </label>

            <div class="relative flex-1">
              <select
              v-model="priority"
                class="
                  block
                  w-full
                  appearance-none
                  rounded-lg
                  border
                  border-gray-300
                  bg-white
                  px-3
                  py-1.5
                  pr-8
                  text-sm
                  text-gray-700
                  shadow-sm
                  focus:border-indigo-500
                  focus:outline-none
                  focus:ring-2
                  focus:ring-indigo-100
                "
              >
                <option v-for="prioritie in priorities" :key="prioritie.id" :value="prioritie.value">
                  {{prioritie.label}}
                </option>
              </select>

              <div
                class="
                  pointer-events-none
                  absolute
                  inset-y-0
                  right-0
                  flex
                  items-center
                  pr-2.5
                  text-gray-400
                "
              >
                ▼
              </div>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <label class="flex items-center gap-2 cursor-pointer">
              <input
              v-model="status"
                type="radio"
                name="status"
                value="pending"
                checked
                class="
                  h-4
                  w-4
                  text-indigo-600
                  border-gray-300
                "
              />

              <span
                class="
                  inline-flex
                  items-center
                  px-4
                  py-1
                  rounded-lg
                  bg-orange-100
                  border
                  border-orange-200
                  text-sm
                  font-medium
                  text-orange-800
                "
              >
                待完成
              </span>
            </label>
          </div>
        </div>

        <!-- 待办内容 -->
        <div class="flex items-center gap-3">
          <label
            class="
              basis-20
              shrink-0
              text-right
              text-gray-700
              font-medium
              text-sm
            "
          >
            待办内容
          </label>

          <input
          v-model="content"
            type="text"
            placeholder="请输入具体待办事项内容..."
            class="
              flex-1
              rounded-lg
              border
              border-gray-300
              bg-white
              px-4
              py-2
              text-sm
              text-gray-700
              shadow-sm
              focus:border-indigo-500
              focus:outline-none
              focus:ring-2
              focus:ring-indigo-100
            "
          />
        </div>

      </div>

      <!-- 按钮区域 -->
      <div
        class="
          flex
          md:flex-col
          gap-3
          md:border-l
          md:border-cyan-200
          md:pl-6
        "
      >
        <button
        @click="handleAdd"
          type="button"
          class="
            flex-1
            py-2.5
            px-4
            bg-orange-200
            hover:bg-orange-300
            text-orange-950
            font-medium
            text-sm
            rounded-xl
            border
            border-orange-300
            shadow-sm
            transition-all
          "
        >
          增加
        </button>

        <button
          @click="taskStore.showtodoItemId !== null && handleDelete(taskStore.showtodoItemId)"
          type="button"
          class="
            flex-1
            py-2.5
            px-4
            bg-orange-200
            hover:bg-orange-300
            text-orange-950
            font-medium
            text-sm
            rounded-xl
            border
            border-orange-300
            shadow-sm
            transition-all
          "
        >
          删除
        </button>

        <button
          @click="handleEdit"
          type="button"
          class="
            flex-1
            py-2.5
            px-4
            bg-orange-200
            hover:bg-orange-300
            text-orange-950
            font-medium
            text-sm
            rounded-xl
            border
            border-orange-300
            shadow-sm
            transition-all
          "
        >
          编辑
        </button>
      </div>

    </div>
  </div>
</template>

<script setup name = "statusbar" lang="ts">
import { ref, watch } from 'vue' 
import { useTaskStore } from '../stores/taskStore'

const taskStore = useTaskStore()

const title = ref('')
const startDate = ref('')
const endDate = ref('')
const content = ref('')
const status = ref<'待完成' | '已完成'>('待完成')
const priority = ref('normal')

const priorities = [
  { id: 1, label: '重要且紧急', value: 'high' },
  { id: 2, label: '重要不紧急', value: 'medium' },
  { id: 3, label: '紧急不重要', value: 'low' },
  { id: 4, label: '普通待办', value: 'normal' }
]


const handleAdd = () => {
  taskStore.addTodo({
    title: title.value,
    startDate: startDate.value,
    endDate: endDate.value,
    content: content.value,
    priority: priority.value,
    status: status.value
  })

  // 添加后清空表单
  title.value = ''
  startDate.value = ''
  endDate.value = ''
  content.value = ''
  priority.value = 'normal'
  status.value = '待完成'
}

const handleDelete = (id: number) => {
  // 删除逻辑
  taskStore.removeTodo(id)

  // 删除后清空表单
  title.value = ''
  startDate.value = ''
  endDate.value = ''
  content.value = ''
  priority.value = 'normal'
  status.value = '待完成'
}

const handleEdit = () => {
  if (taskStore.showtodoItemId === null) {
    return
  }

  taskStore.updateTodo({
    id: taskStore.showtodoItemId,
    title: title.value,
    startDate: startDate.value,
    endDate: endDate.value,
    content: content.value,
    priority: priority.value,
    status: status.value
  })
}

watch(
  () => taskStore.showtodoItem,
  (task) => {
    if (!task) return

    title.value = task.title
    startDate.value = task.startDate
    endDate.value = task.endDate
    content.value = task.content
    priority.value = task.priority
    status.value = task.status
  },
  { immediate: true }
)

</script>