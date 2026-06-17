import { useMutation, useQueryClient } from '@tanstack/react-query'
import { todosApi } from '@/api/todos'
import type { Todo } from '@/features/todos/types'

export const useDeleteTodo = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: todosApi.delete,
    onSuccess: (_, deletedId) => {
      queryClient.setQueryData<Todo[]>(['todos'], (old = []) =>
        old.filter((t) => t.id !== deletedId)
      )
    },
  })
}