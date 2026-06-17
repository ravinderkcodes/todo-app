import { useQuery } from '@tanstack/react-query'
import { todosApi } from '@/api/todos'

export const useTodos = () => {
  return useQuery({
    queryKey: ['todos'],
    queryFn: todosApi.getAll,
  })
}