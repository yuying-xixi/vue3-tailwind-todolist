// 待办事项的类型定义
export interface TodoItem {
  id: number
  title: string
  startDate: string
  endDate: string
  priority: string
  status: '已完成' | '待完成'
  content: string
}