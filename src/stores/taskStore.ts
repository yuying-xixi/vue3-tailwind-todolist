import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import type { TodoItem } from '../types/task'

export const useTaskStore = defineStore('task-store', () => {
  const todoList = ref<TodoItem[]>([])

  const showtodoItemId = ref<number | null>(null)

  const showtodoItem = computed(() => {
  return todoList.value.find(
    item => item.id === showtodoItemId.value
  )
})

  const todoCount = computed(() => {
  return todoList.value.length
})

  const completedCount = computed(() => {
    return todoList.value.filter(todo => todo.status === '已完成').length
  })

  const pendingCount = computed(() => {
    return todoList.value.filter(todo => todo.status === '待完成').length
  })

  const highPriorityCount = computed(() => {
    return todoList.value.filter(todo => todo.priority === 'high').length
  })

  const normalPriorityCount = computed(() => {
    return todoList.value.filter(todo => todo.priority === 'normal').length
  })

  const lowPriorityCount = computed(() => {
    return todoList.value.filter(todo => todo.priority === 'low').length
  })

  const mediumPriorityCount = computed(() => {
    return todoList.value.filter(todo => todo.priority === 'medium').length
  })

  const highPriorityTasks = computed(() => {
    return todoList.value.filter(todo => todo.priority === 'high')
  })

  const normalPriorityTasks = computed(() => {
    return todoList.value.filter(todo => todo.priority === 'normal')
  })

  const lowPriorityTasks = computed(() => {
    return todoList.value.filter(todo => todo.priority === 'low')
  })

  const mediumPriorityTasks = computed(() => {
    return todoList.value.filter(todo => todo.priority === 'medium')
  })

  const addTodo = (task: Omit<TodoItem, 'id'>) => {
  todoList.value.push({
    id: Date.now(),
    ...task
  })
}
  const removeTodo = (id: number) => {
    todoList.value = todoList.value.filter(todo => todo.id !== id)
  }

  const updateTodo = (updatedTask: TodoItem) => {
    const index = todoList.value.findIndex(todo => todo.id === updatedTask.id)
    if (index !== -1) {
      todoList.value[index] = updatedTask
    }
  }

  return {
    todoList,
    showtodoItemId,
    showtodoItem,
    todoCount,
    completedCount,
    pendingCount,
    highPriorityCount,
    normalPriorityCount,
    lowPriorityCount,
    mediumPriorityCount,
    highPriorityTasks,
    normalPriorityTasks,
    lowPriorityTasks,
    mediumPriorityTasks,
    addTodo,
    removeTodo,
    updateTodo
  }

})