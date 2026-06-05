<!-- 待办事项状态栏 -->
<template>
  <Transition enter-active-class="transition-all duration-300" enter-from-class="opacity-0 -translate-y-8"
    enter-to-class="opacity-100 translate-y-0" leave-active-class="transition-all duration-300"
    leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-8">
    <div v-if="showToast" class="
        fixed
        top-4
        left-1/2
        -translate-x-1/2
        z-50
        rounded-lg
        bg-green-500
        px-6
        py-3
        text-white
        shadow-lg
      ">
      {{ toastMessage }}
    </div>
  </Transition>

  <div class="
      w-full
      bg-cyan-100
      rounded-2xl
      shadow-inner
      border
      border-cyan-200
      p-4
    ">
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
          <input v-model="title" type="text" placeholder="请输入待办事项标题" class="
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
                              transition
                duration-300
hover:scale-105
            " />
        </div>

        <!-- 开始日期 -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div class="flex items-center gap-3">
            <label class="
                basis-20
                shrink-0
                text-right
                text-gray-700
                font-medium
                text-sm
              ">
              开始日期
            </label>

            <input v-model="startDate" type="date" class="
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
                transition
                duration-300
hover:scale-105
              " />
          </div>

          <div class="
              hidden
              sm:block
              text-sm
              font-semibold
              text-gray-700
            ">
            状态栏
          </div>
        </div>

        <!-- 截止日期 -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div class="flex items-center gap-3">
            <label class="
                basis-20
                shrink-0
                text-right
                text-gray-700
                font-medium
                text-sm
              ">
              截止日期
            </label>

            <input v-model="endDate" type="date" class="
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
                                transition
                duration-300
hover:scale-105
              " />
          </div>
          <!-- 状态选择 -->
          <div class="flex items-center gap-3">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="status" value="已完成" v-model="status" class="
                  h-4
                  w-4
                  text-indigo-600
                  border-gray-300
                                  transition
                duration-300
hover:scale-105
                " />

              <span class="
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
                ">
                已完成
              </span>
            </label>
          </div>
        </div>

        <!-- 重要程度 -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div class="flex items-center gap-3">
            <label class="
                basis-20
                shrink-0
                text-right
                text-gray-700
                font-medium
                text-sm
                
              ">
              重要程度
            </label>

            <div class="relative flex-1">
              <select v-model="priority" class="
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
                                  transition
                duration-300
hover:scale-105
                ">
                <option v-for="prioritie in priorities" :key="prioritie.id" :value="prioritie.value">
                  {{ prioritie.label }}
                </option>
              </select>

              <div class="
                  pointer-events-none
                  absolute
                  inset-y-0
                  right-0
                  flex
                  items-center
                  pr-2.5
                  text-gray-400
                ">
                ▼
              </div>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <label class="flex items-center gap-2 cursor-pointer">
              <input v-model="status" type="radio" name="status" value="待完成" checked class="
                  h-4
                  w-4
                  text-indigo-600
                  border-gray-300
                                  transition
                duration-300
hover:scale-105
                " />

              <span class="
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
                ">
                待完成
              </span>
            </label>
          </div>
        </div>

        <!-- 待办内容 -->
        <div class="flex items-center gap-3">
          <label class="
              basis-20
              shrink-0
              text-right
              text-gray-700
              font-medium
              text-sm
            ">
            待办内容
          </label>

          <input v-model="content" type="text" placeholder="请输入具体待办事项内容..." class="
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
                              transition
                duration-300
hover:scale-105
            " />
        </div>

      </div>

      <!-- 按钮区域 -->
      <div class="
          flex
          md:flex-col
          gap-3
          md:border-l
          md:border-cyan-200
          md:pl-6
        ">
        <button @click="handleAdd" type="button" class="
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
duration-300
hover:scale-105
          ">
          增加
        </button>

        <button @click="taskStore.showtodoItemId !== null && handleDelete(taskStore.showtodoItemId)" type="button"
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
duration-300
hover:scale-105
          ">
          删除
        </button>

        <button @click="handleEdit" type="button" class="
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
            duration-300
hover:scale-105
          ">
          编辑
        </button>
      </div>

    </div>
  </div>
</template>

<script setup name="statusbar" lang="ts">
import { ref, watch } from 'vue'
import { useTaskStore } from '../stores/taskStore'

const taskStore = useTaskStore()

const title = ref('')
const startDate = ref('')
const endDate = ref('')
const content = ref('')
const status = ref<'待完成' | '已完成'>('待完成')
const priority = ref('normal')

const showToast = ref(false)
const toastMessage = ref('')

const priorities = [
  { id: 1, label: '重要且紧急', value: 'high' },
  { id: 2, label: '重要不紧急', value: 'medium' },
  { id: 3, label: '紧急不重要', value: 'low' },
  { id: 4, label: '普通待办', value: 'normal' }
]

// 添加任务逻辑
const handleAdd = () => {
    // 如果当前正在编辑的任务存在于待办列表中，说明用户没有修改完表单就点击了添加按钮，此时提示用户填写完整信息
  if (
    taskStore.isTodoExist(taskStore.showtodoItemId as number) &&
    taskStore.showtodoItemId !== null
  ) {
    toastMessage.value = 'id为' + taskStore.showtodoItemId + '的任务正在编辑中，请修改完表单后再点击添加'
    showToast.value = true
    setTimeout(() => (showToast.value = false), 2000)
    return
  }

  // 简单的表单验证
  if (
    !title.value ||
    !startDate.value ||
    !endDate.value ||
    !content.value ||
    !priority.value ||
    !status.value
  ) {
    toastMessage.value = '请填写完整信息'
    showToast.value = true
    setTimeout(() => (showToast.value = false), 2000)
    return
  }

  // 添加任务到 store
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

  // 弹窗显示成功
  toastMessage.value = '添加成功'
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 2000)
}

// 删除任务逻辑
const handleDelete = (id: number) => {
  // 如果要删除的任务不存在，提示用户
  if (!taskStore.isTodoExist(id)) {
    toastMessage.value = 'id为' + id + '的任务不存在，无法删除'
    showToast.value = true
    setTimeout(() => (showToast.value = false), 2000)
    return
  }

  // 删除逻辑
  taskStore.removeTodo(id)

  // 删除后清空表单
  title.value = ''
  startDate.value = ''
  endDate.value = ''
  content.value = ''
  priority.value = 'normal'
  status.value = '待完成'

  taskStore.showtodoItemId = null

  // 弹窗显示删除成功
  toastMessage.value = '删除成功'
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 2000)
}

// 编辑任务逻辑
const handleEdit = () => {
  if (taskStore.showtodoItemId === null) {
    return
  }

  // 如果要编辑的任务不存在，提示用户
  if (!taskStore.isTodoExist(taskStore.showtodoItemId)) {
    toastMessage.value = 'id为' + taskStore.showtodoItemId + '的任务不存在，无法编辑'
    showToast.value = true
    setTimeout(() => (showToast.value = false), 2000)
    return
  }

  // 简单的表单验证
  if (
    !title.value ||
    !startDate.value ||
    !endDate.value ||
    !content.value ||
    !priority.value ||
    !status.value
  ) {
    toastMessage.value = '请填写完整信息'
    showToast.value = true
    setTimeout(() => (showToast.value = false), 2000)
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

  // 弹窗显示修改成功
  toastMessage.value = '修改成功'
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 2000)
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