import { TodoForm } from '@/features/todos/components/TodoForm'
import { TodoList } from '@/features/todos/components/TodoList'

export default function HomePage() {
  return (
    <div className="max-w-xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Todo App</h1>
      <TodoForm />
      <TodoList />
    </div>
  )
}