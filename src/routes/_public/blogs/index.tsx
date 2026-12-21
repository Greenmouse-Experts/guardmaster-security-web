import { createFileRoute } from '@tanstack/react-router'
import { blogPosts } from '#/lib/content'
import { EmptyState, PublicScaffold } from '#/components/scaffold'

export const Route = createFileRoute('/_public/blogs/')({
  component: () => (
    <PublicScaffold title="Blog" intro="Published articles, categories and updates from Guardmaster Securityhaus™.">
      <div className="mt-8">
        {blogPosts.length === 0 ? (
          <EmptyState title="No posts published yet" message="Articles will appear here once published through the CMS/API." />
        ) : (
          <ul className="space-y-4">
            {blogPosts.map((p) => (
              <li key={p.slug} className="rounded-lg border p-5">
                <p className="font-semibold">{p.title}</p>
                <p className="mt-1 text-sm text-neutral-600">{p.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </PublicScaffold>
  ),
})
