import { Link, createFileRoute } from '@tanstack/react-router'
import { usePublicBlogs } from '#/api/public/hooks'
import { EmptyState, PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/blogs/')({ component: BlogsPage })

function BlogsPage() {
  const { data, isLoading, isError } = usePublicBlogs()
  const posts = data?.items ?? []

  return (
    <PublicScaffold title="Blog" intro="Published articles, categories and updates from Guardmaster Securityhaus™.">
      <div className="mt-8">
        {isLoading ? (
          <p className="text-sm text-neutral-500">Loading articles…</p>
        ) : posts.length === 0 ? (
          <EmptyState
            title="No posts published yet"
            message={isError ? 'Articles could not be loaded right now.' : 'Articles will appear here once published through the CMS/API.'}
          />
        ) : (
          <ul className="space-y-4">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link to="/blogs/$slug" params={{ slug: p.slug }} className="block rounded-lg border p-5 hover:shadow">
                  <p className="font-semibold">{p.title}</p>
                  {(p.excerpt || p.content) && <p className="mt-1 text-sm text-neutral-600">{p.excerpt ?? p.content}</p>}
                  <p className="mt-2 text-xs text-neutral-500">
                    {[p.authorName, p.publishedAt ?? p.createdAt].filter(Boolean).join(' · ')}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </PublicScaffold>
  )
}
