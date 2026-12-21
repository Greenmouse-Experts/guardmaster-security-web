import { createFileRoute } from '@tanstack/react-router'
import { site } from '#/lib/site'
import { PendingNotice, PublicScaffold, ScaffoldForm } from '#/components/scaffold'

export const Route = createFileRoute('/_public/contact')({ component: Contact })

function Contact() {
  return (
    <PublicScaffold title="Contact Us" intro="Approved contact information and an enquiry form.">
      <div className="mt-6 space-y-1 text-neutral-700">
        <p>{site.name}™</p>
        <p>{site.licence}</p>
        <p>
          <a className="underline" href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
        </p>
      </div>
      <PendingNotice>
        Public contact details and licence wording are subject to client confirmation before publication
        (spec §13.13). There is no contact/enquiry endpoint in the API contract yet, so this form still does not
        send — use the phone number above.
      </PendingNotice>
      <ScaffoldForm
        fields={[
          { name: 'name', label: 'Full name', type: 'text', required: true },
          { name: 'email', label: 'Email address', type: 'email', required: true },
          { name: 'topic', label: 'Topic', type: 'select', required: true },
          { name: 'message', label: 'Message', type: 'textarea', required: true },
        ]}
        submitLabel="Send enquiry"
      />
    </PublicScaffold>
  )
}
