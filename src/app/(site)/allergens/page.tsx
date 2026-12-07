// The allergens, /allergens: every allergen on the menu, each a link to its own page, which lists the
// dishes that contain it.
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Allergens',
  description: 'The allergens in the dishes of Bistro De Kade, and which dishes contain each one.',
}

export default async function AllergensPage() {
  const payload = await getPayload({ config })
  const allergens = (await payload.find({ collection: 'allergens', sort: 'name', depth: 0, limit: 100 })).docs

  return (
    <div className="grid gap-block pb-6">
      <PageTitle
        title="Allergens"
        intro="Open an allergen to see which dishes contain it. To see the dishes without it, use Free from on the menu."
      />

      {allergens.length === 0 ? (
        <Notice tone="warning" label="Not online yet" className="max-w-3xl">
          <p>The allergens are not online yet. Call the bistro to ask about a dish.</p>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-1">
          {allergens.map((allergen) => (
            <li key={allergen.id}>
              <Link href={`/allergens/${allergen.slug}`}>{allergen.name}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
