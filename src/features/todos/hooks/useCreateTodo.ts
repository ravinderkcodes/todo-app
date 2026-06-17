import { useMutation, useQueryClient } from '@tanstack/react-query'
import { todosApi } from '@/api/todos'
import type { Todo } from '@/features/todos/types'

export const useCreateTodo = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: todosApi.create,
    onSuccess: (newTodo) => {
      queryClient.setQueryData<Todo[]>(['todos'], (old = []) => [newTodo, ...old])
    },
  })
}