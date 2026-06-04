import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import type { TodoItem } from '../types/task'

export const useTaskStore = defineStore('task-store', () => {
  const todoList = ref<TodoItem[]>([])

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
    todoCount,
    completedCount,
    pendingCount,
    highPriorityCount,
    normalPriorityCount,
    lowPriorityCount,
    mediumPriorityCount,
    addTodo,
    removeTodo,
    updateTodo
  }

})