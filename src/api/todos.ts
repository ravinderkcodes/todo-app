import { apiClient } from './client'
import type { Todo, CreateTodoInput } from '@/features/todos/types'

export const todosApi = {
  getAll: async (): Promise<Todo[]> => {
    const { data } = await apiClient.get('/todos?_limit=20')
    return data
  },
  create: async (todo: CreateTodoInput): Promise<Todo> => {
    const { data } = await apiClient.post('/todos', todo)
    return data
  },
  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/todos/${id}`)
  },
}