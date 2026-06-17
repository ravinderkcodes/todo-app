import { useTodos } from '../hooks/useTodos'
import { TodoItem } from './TodoItem'

export function TodoList() {
  const { data: todos, isLoading, isError, error } = useTodos()

  if (isLoading) return <p>Loading todos...</p>
  if (isError) return <p className="text-red-500">Error: {(error as Error).message}</p>
  if (!todos?.length) return <p>No todos yet.</p>

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  )
}