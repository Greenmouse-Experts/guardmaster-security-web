import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_public/blogs')({
  component: () => (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">Blogs</h1>
      <p className="mt-4 text-neutral-600">No posts yet.</p>
    </div>
  ),
})
