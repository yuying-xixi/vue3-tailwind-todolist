import { defineStore } from "pinia";
import { ref, computed } from "vue";

import type { TodoItem } from "../types/task";

export const useTaskStore = defineStore("task-store", () => {
  const todoList = ref<TodoItem[]>([
  {
    id: 1,
    title: '完成 Vue3 学习',
    startDate: '2026-06-01',
    endDate: '2026-06-10',
    priority: 'high',
    status: '待完成',
    content: '学习 Composition API、Pinia、Vue Router 等核心知识。'
  },
  {
    id: 2,
    title: '开发 TodoList 项目',
    startDate: '2026-06-03',
    endDate: '2026-06-15',
    priority: 'normal',
    status: '待完成',
    content: '实现任务增删改查、任务筛选和本地存储功能。'
  },
  {
    id: 3,
    title: '整理面试题',
    startDate: '2026-05-25',
    endDate: '2026-06-05',
    priority: 'high',
    status: '已完成',
    content: '整理 Vue、TypeScript、Pinia 和 JavaScript 高频面试题。'
  },
  {
    id: 4,
    title: '晨跑锻炼',
    startDate: '2026-06-05',
    endDate: '2026-06-30',
    priority: 'low',
    status: '待完成',
    content: '每天早晨跑步 30 分钟，保持健康作息。'
  },
  {
    id: 5,
    title: '阅读技术书籍',
    startDate: '2026-06-02',
    endDate: '2026-06-20',
    priority: 'normal',
    status: '待完成',
    content: '阅读《深入浅出 TypeScript》并完成笔记整理。'
  }
]);


  const showtodoItemId = ref<number | null>(null);


  const showtodoItem = computed(() => {
    return todoList.value.find((item) => item.id === showtodoItemId.value);
  });

  const todoCount = computed(() => {
    return todoList.value.length;
  });

  const completedCount = computed(() => {
    return todoList.value.filter((todo) => todo.status === "已完成").length;
  });

  const pendingCount = computed(() => {
    return todoList.value.filter((todo) => todo.status === "待完成").length;
  });

  const highPriorityCount = computed(() => {
    return todoList.value.filter((todo) => todo.priority === "high").length;
  });

  const normalPriorityCount = computed(() => {
    return todoList.value.filter((todo) => todo.priority === "normal").length;
  });

  const lowPriorityCount = computed(() => {
    return todoList.value.filter((todo) => todo.priority === "low").length;
  });

  const mediumPriorityCount = computed(() => {
    return todoList.value.filter((todo) => todo.priority === "medium").length;
  });

  const highPriorityTasks = computed(() => {
    return todoList.value.filter((todo) => todo.priority === "high");
  });

  const normalPriorityTasks = computed(() => {
    return todoList.value.filter((todo) => todo.priority === "normal");
  });

  const lowPriorityTasks = computed(() => {
    return todoList.value.filter((todo) => todo.priority === "low");
  });

  const mediumPriorityTasks = computed(() => {
    return todoList.value.filter((todo) => todo.priority === "medium");
  });

  const addTodo = (task: Omit<TodoItem, "id">) => {
    todoList.value.push({
      id: Date.now(),
      ...task,
    });
  };
  const removeTodo = (id: number) => {
    todoList.value = todoList.value.filter((todo) => todo.id !== id);
  };

  const updateTodo = (updatedTask: TodoItem) => {
    const index = todoList.value.findIndex(
      (todo) => todo.id === updatedTask.id,
    );
    if (index !== -1) {
      todoList.value[index] = updatedTask;
    }
  };

  const isTodoExist = (id: number): boolean => {
  return todoList.value.some(todo => todo.id === id)
};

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
    updateTodo,
    isTodoExist,
  };
});
