import type { Todo } from '../types'
import { useDeleteTodo } from '../hooks/useDeleteTodo'

export function TodoItem({ todo }: { todo: Todo }) {
  const { mutate: deleteTodo, isPending } = useDeleteTodo()

  return (
    <li className="flex justify-between items-center border-b py-2">
      <span className={todo.completed ? 'line-through text-gray-400' : ''}>
        {todo.title}
      </span>
      <button
        onClick={() => deleteTodo(todo.id)}
        disabled={isPending}
        className="text-red-500 text-sm"
      >
        Delete
      </button>
    </li>
  )
}