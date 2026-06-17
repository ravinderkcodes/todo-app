import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCreateTodo } from '../hooks/useCreateTodo'

const schema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
})

type FormData = z.infer<typeof schema>

export function TodoForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })
  const { mutate, isPending } = useCreateTodo()

  const onSubmit = (data: FormData) => {
    mutate(
      { title: data.title, completed: false, userId: 1 },
      { onSuccess: () => reset() }
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2 mb-4">
      <input
        {...register('title')}
        placeholder="Add a new todo..."
        className="flex-1 border rounded px-3 py-2"
      />
      <button
        type="submit"
        disabled={isPending}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {isPending ? 'Adding...' : 'Add'}
      </button>
      {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
    </form>
  )
}