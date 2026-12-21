import { Link, createFileRoute } from '@tanstack/react-router'
import { usePublicBlog } from '#/api/public/hooks'
import { PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/blogs/$slug')({ component: BlogDetail })

function BlogDetail() {
  const { slug } = Route.useParams()
  const { data: post, isLoading, isError } = usePublicBlog(slug)

  if (isLoading) {
    return (
      <PublicScaffold title="Loading article…">
        <p className="mt-4 text-sm text-neutral-500">Loading…</p>
      </PublicScaffold>
    )
  }
  if (isError || !post) {
    return <p className="p-12 text-center">Article not found.</p>
  }

  const intro = post.excerpt ?? ''
  const paragraphs = (post.content ?? '').split(/\n{2,}/).filter(Boolean)

  return (
    <PublicScaffold title={post.title} intro={intro || undefined}>
      <Link to="/blogs" className="text-sm underline">← All articles</Link>
      <p className="mt-2 text-xs text-neutral-500">
        {[post.authorName, post.publishedAt ?? post.createdAt].filter(Boolean).join(' · ')}
      </p>
      <div className="mt-6 space-y-4 text-neutral-700">
        {paragraphs.length > 0 ? paragraphs.map((para, i) => <p key={i}>{para}</p>) : intro ? null : <p>{post.title}</p>}
      </div>
    </PublicScaffold>
  )
}
