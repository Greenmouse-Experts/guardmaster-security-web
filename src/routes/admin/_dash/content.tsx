import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { createFileRoute } from '@tanstack/react-router'
import {
  useCreateCmsAffiliations,
  useCreateCmsBlogs,
  useCreateCmsFaqs,
  useDeleteCmsFaqsById,
  useGetCmsAffiliations,
  useGetCmsBlogs,
  useGetCmsFaqs,
  useSetCmsSiteInfo,
  useUpdateCmsAffiliationsById,
} from '#/api/admin/content/hooks'
import { PageHeading } from '#/components/dashboard-shell'
import { DataTable, adminInputCls, adminLabelCls, toastError, toastOk } from '#/components/admin-ui'

export const Route = createFileRoute('/admin/_dash/content')({ component: AdminContentPage })

type Row = Record<string, unknown>

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 rounded-lg border bg-white p-5">
      <h2 className="mb-3 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  )
}

function AdminContentPage() {
  const faqs = useGetCmsFaqs()
  const blogs = useGetCmsBlogs()
  const affiliations = useGetCmsAffiliations()
  const createFaq = useCreateCmsFaqs()
  const deleteFaq = useDeleteCmsFaqsById()
  const createBlog = useCreateCmsBlogs()
  const createAffiliation = useCreateCmsAffiliations()
  const updateAffiliation = useUpdateCmsAffiliationsById()
  const setSiteInfo = useSetCmsSiteInfo()
  const [faq, setFaq] = useState<Record<string, string>>({ audience: 'CLIENT', status: 'DRAFT' })
  const [blog, setBlog] = useState<Record<string, string>>({ status: 'DRAFT' })
  const [aff, setAff] = useState<Record<string, string>>({ isVerifiedForPublicDisplay: 'false' })
  const [siteInfoJson, setSiteInfoJson] = useState('{}')

  const faqField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFaq((v) => ({ ...v, [k]: e.target.value }))
  const blogField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setBlog((v) => ({ ...v, [k]: e.target.value }))
  const affField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setAff((v) => ({ ...v, [k]: e.target.value }))

  async function onCreateFaq(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await createFaq.mutateAsync({
        body: { audience: faq.audience ?? 'CLIENT', question: faq.question ?? '', answer: faq.answer ?? '', displayOrder: faq.displayOrder ? Number(faq.displayOrder) : undefined, status: faq.status ?? 'DRAFT' },
      })
      toastOk(res, 'FAQ created.')
      faqs.refetch()
    } catch (err) {
      toastError(err, 'Could not create the FAQ.')
    }
  }

  async function onCreateBlog(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await createBlog.mutateAsync({
        body: { slug: blog.slug ?? '', title: blog.title ?? '', excerpt: blog.excerpt || undefined, content: blog.content ?? '', coverImageUrl: blog.coverImageUrl || undefined, authorName: blog.authorName || undefined, status: blog.status ?? 'DRAFT' },
      })
      toastOk(res, 'Blog article created.')
      blogs.refetch()
    } catch (err) {
      toastError(err, 'Could not create the blog article.')
    }
  }

  async function onCreateAffiliation(e: FormEvent) {
    e.preventDefault()
    try {
      const res = await createAffiliation.mutateAsync({
        body: {
          name: aff.name ?? '',
          designationLabel: aff.designationLabel || undefined,
          logoUrl: aff.logoUrl || undefined,
          websiteUrl: aff.websiteUrl || undefined,
          isVerifiedForPublicDisplay: aff.isVerifiedForPublicDisplay === 'true',
          displayOrder: aff.displayOrder ? Number(aff.displayOrder) : undefined,
        },
      })
      toastOk(res, 'Affiliation added.')
      affiliations.refetch()
    } catch (err) {
      toastError(err, 'Could not add the affiliation.')
    }
  }

  async function onToggleVerified(row: Row) {
    try {
      const res = await updateAffiliation.mutateAsync({
        id: String(row.id),
        body: {
          name: String(row.name ?? ''),
          designationLabel: typeof row.designationLabel === 'string' ? row.designationLabel : undefined,
          logoUrl: typeof row.logoUrl === 'string' ? row.logoUrl : undefined,
          websiteUrl: typeof row.websiteUrl === 'string' ? row.websiteUrl : undefined,
          isVerifiedForPublicDisplay: row.isVerifiedForPublicDisplay !== true,
          displayOrder: typeof row.displayOrder === 'number' ? row.displayOrder : undefined,
        },
      })
      toastOk(res, 'Affiliation updated.')
      affiliations.refetch()
    } catch (err) {
      toastError(err, 'Could not update the affiliation.')
    }
  }

  async function onSiteInfo(e: FormEvent) {
    e.preventDefault()
    let parsed: unknown
    try {
      parsed = JSON.parse(siteInfoJson)
    } catch {
      toast.error('Site-info must be valid JSON.')
      return
    }
    try {
      const res = await setSiteInfo.mutateAsync({ body: { siteInfo: parsed as Record<string, unknown> } })
      toastOk(res, 'Site info saved.')
    } catch (err) {
      toastError(err, 'Could not save site info.')
    }
  }

  return (
    <>
      <PageHeading title="Content Management">
        Editable public content: FAQs, blog articles, affiliations and site metadata. Nothing unverified is published —
        affiliations display publicly only when their verified flag is on.
      </PageHeading>

      <Section title="FAQs">
        <DataTable
          columns={[
            { key: 'audience', label: 'Audience' },
            { key: 'question', label: 'Question' },
            { key: 'status', label: 'Status' },
            {
              key: '__actions',
              label: '',
              render: (r) => (
                <button
                  className="underline"
                  onClick={async () => {
                    try {
                      const res = await deleteFaq.mutateAsync({ id: String(r.id) })
                      toastOk(res, 'FAQ deleted.')
                      faqs.refetch()
                    } catch (err) {
                      toastError(err, 'Could not delete the FAQ.')
                    }
                  }}
                >
                  Delete
                </button>
              ),
            },
          ]}
          rows={faqs.data?.items as Array<Record<string, unknown>> | undefined}
          isLoading={faqs.isLoading}
          isError={faqs.isError}
          error={faqs.error}
          onRetry={() => faqs.refetch()}
          emptyMessage="No FAQs yet."
        />
        <form onSubmit={onCreateFaq} className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="faq-audience" className={adminLabelCls}>Audience</label>
            <select id="faq-audience" value={faq.audience ?? 'CLIENT'} onChange={faqField('audience')} className={adminInputCls}>
              <option value="CLIENT">Client</option>
              <option value="GUARD">Guard</option>
            </select>
          </div>
          <div>
            <label htmlFor="faq-status" className={adminLabelCls}>Status</label>
            <select id="faq-status" value={faq.status ?? 'DRAFT'} onChange={faqField('status')} className={adminInputCls}>
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="faq-q" className={adminLabelCls}>Question *</label>
            <input id="faq-q" required value={faq.question ?? ''} onChange={faqField('question')} className={adminInputCls} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="faq-a" className={adminLabelCls}>Answer *</label>
            <textarea id="faq-a" required rows={3} value={faq.answer ?? ''} onChange={faqField('answer')} className={adminInputCls} />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={createFaq.isPending} className="rounded-lg border px-4 py-2 text-sm font-semibold disabled:opacity-50">
              {createFaq.isPending ? 'Creating…' : 'Create FAQ'}
            </button>
          </div>
        </form>
      </Section>

      <Section title="Blog articles">
        <DataTable
          columns={[
            { key: 'title', label: 'Title' },
            { key: 'slug', label: 'Slug' },
            { key: 'status', label: 'Status' },
            { key: 'authorName', label: 'Author' },
          ]}
          rows={blogs.data?.items as Array<Record<string, unknown>> | undefined}
          isLoading={blogs.isLoading}
          isError={blogs.isError}
          error={blogs.error}
          onRetry={() => blogs.refetch()}
          emptyMessage="No blog articles yet."
        />
        <form onSubmit={onCreateBlog} className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="bl-title" className={adminLabelCls}>Title *</label>
            <input id="bl-title" required value={blog.title ?? ''} onChange={blogField('title')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="bl-slug" className={adminLabelCls}>Slug *</label>
            <input id="bl-slug" required value={blog.slug ?? ''} onChange={blogField('slug')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="bl-author" className={adminLabelCls}>Author</label>
            <input id="bl-author" value={blog.authorName ?? ''} onChange={blogField('authorName')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="bl-status" className={adminLabelCls}>Status</label>
            <select id="bl-status" value={blog.status ?? 'DRAFT'} onChange={blogField('status')} className={adminInputCls}>
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="bl-excerpt" className={adminLabelCls}>Excerpt</label>
            <input id="bl-excerpt" value={blog.excerpt ?? ''} onChange={blogField('excerpt')} className={adminInputCls} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="bl-content" className={adminLabelCls}>Content *</label>
            <textarea id="bl-content" required rows={4} value={blog.content ?? ''} onChange={blogField('content')} className={adminInputCls} />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={createBlog.isPending} className="rounded-lg border px-4 py-2 text-sm font-semibold disabled:opacity-50">
              {createBlog.isPending ? 'Creating…' : 'Create article'}
            </button>
          </div>
        </form>
      </Section>

      <Section title="Affiliations, certifications & partnerships">
        <DataTable
          columns={[
            { key: 'name', label: 'Name' },
            { key: 'designationLabel', label: 'Designation' },
            { key: 'isVerifiedForPublicDisplay', label: 'Verified for public display' },
            {
              key: '__actions',
              label: '',
              render: (r) => (
                <button className="underline" onClick={() => onToggleVerified(r)}>
                  {r.isVerifiedForPublicDisplay ? 'Unverify' : 'Verify for display'}
                </button>
              ),
            },
          ]}
          rows={affiliations.data?.items as Array<Record<string, unknown>> | undefined}
          isLoading={affiliations.isLoading}
          isError={affiliations.isError}
          error={affiliations.error}
          onRetry={() => affiliations.refetch()}
          emptyMessage="No affiliations yet."
        />
        <form onSubmit={onCreateAffiliation} className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="af-name" className={adminLabelCls}>Name *</label>
            <input id="af-name" required value={aff.name ?? ''} onChange={affField('name')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="af-desig" className={adminLabelCls}>Designation label</label>
            <input id="af-desig" value={aff.designationLabel ?? ''} onChange={affField('designationLabel')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="af-web" className={adminLabelCls}>Website URL</label>
            <input id="af-web" value={aff.websiteUrl ?? ''} onChange={affField('websiteUrl')} className={adminInputCls} />
          </div>
          <div>
            <label htmlFor="af-verified" className={adminLabelCls}>Verified for public display</label>
            <select id="af-verified" value={aff.isVerifiedForPublicDisplay ?? 'false'} onChange={affField('isVerifiedForPublicDisplay')} className={adminInputCls}>
              <option value="false">No</option>
              <option value="true">Yes</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={createAffiliation.isPending} className="rounded-lg border px-4 py-2 text-sm font-semibold disabled:opacity-50">
              {createAffiliation.isPending ? 'Adding…' : 'Add affiliation'}
            </button>
          </div>
        </form>
      </Section>

      <Section title="Site info (public metadata)">
        <form onSubmit={onSiteInfo} className="space-y-4">
          <div>
            <label htmlFor="si-json" className={adminLabelCls}>Site-info JSON (brand, licence statement, contact, leadership, QR destinations)</label>
            <textarea id="si-json" rows={6} value={siteInfoJson} onChange={(e) => setSiteInfoJson(e.target.value)} className={`${adminInputCls} font-mono text-xs`} />
          </div>
          <button type="submit" disabled={setSiteInfo.isPending} className="rounded-lg border px-4 py-2 text-sm font-semibold disabled:opacity-50">
            {setSiteInfo.isPending ? 'Saving…' : 'Save site info'}
          </button>
        </form>
      </Section>
    </>
  )
}
