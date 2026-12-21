import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { blogPosts } from '#/lib/content'
import { PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/blogs/$slug')({
  loader: ({ params }) => {
    const post = blogPosts.find((p) => p.slug === params.slug)
    if (!post) throw notFound()
    return post
  },
  notFoundComponent: () => <p className="p-12 text-center">Article not found.</p>,
  component: BlogDetail,
})

function BlogDetail() {
  const post = Route.useLoaderData()
  return (
    <PublicScaffold title={post.title} intro={post.summary}>
      <Link to="/blogs" className="text-sm underline">← All articles</Link>
      <p className="mt-6 text-neutral-700">{post.summary}</p>
    </PublicScaffold>
  )
}
