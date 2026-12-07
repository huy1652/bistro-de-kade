// The evenings' list page, where the menu's "Reserve" link goes. It lists every evening (stored in
// the clinics collection) with a link to its own page. Until an editor adds an evening in /admin, it
// says so honestly, instead of showing an empty page.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { formatWhen } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'


export const metadata: Metadata = {
  title: 'Reserve',
  description: 'Choose an evening at Bistro De Kade and reserve a table online.',
}

export default async function ClinicsPage() {
  const payload = await getPayload({ config })
  // Newest first: the evening added last is usually the one that is on now.
  const clinics = (await payload.find({ collection: 'clinics', sort: '-createdAt', depth: 0, limit: 20 })).docs

  return (
    <div className="pb-6">
      <PageTitle
        title="Reserve"
        intro="Choose an evening, then reserve a table for a time that still has one free."
      />
      {clinics.length === 0 ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">Reservations open soon</p>
          <p>When they open, you can choose an evening on this page and reserve a table.</p>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {clinics.map((clinic) => (
            <li key={clinic.id} className="grid">
              <FramedCard title={clinic.name} href={`/reserve/${clinic.slug}`} accent="coral" headingLevel="h2">
                <p className="font-semibold">{formatWhen(clinic)}</p>
                <p>{clinic.summary}</p>
                <ButtonLink href={`/reserve/${clinic.slug}`} className="w-fit">Reserve a table</ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
