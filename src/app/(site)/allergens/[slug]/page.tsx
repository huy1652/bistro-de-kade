// One allergen, /allergens/<slug>: the other side of the many-to-many. It lists every dish that
// contains it, read through the join on allergens (src/collections/Allergens.ts).
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findAllergen = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'allergens',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    joins: { dishes: { limit: 100, sort: 'title' } },
  })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const allergen = await findAllergen((await params).slug)
  return allergen ? { title: allergen.name } : {}
}

export default async function AllergenPage({ params }: Props) {
  const allergen = await findAllergen((await params).slug)
  if (!allergen) notFound()
  const dishes = (allergen.dishes?.docs ?? []).filter((dish) => typeof dish === 'object')

  return (
    <article className="grid gap-block pb-6">
      <div>
        <ParentLink href="/allergens" label="Allergens" current={allergen.name} />
        <PageTitle title={allergen.name} intro={allergen.description} className="mt-3 sm:mt-4" />
      </div>
      <section aria-labelledby="dishes" className="grid max-w-3xl gap-3">
        <h2 id="dishes" className="text-2xl">
          {dishes.length === 0 ? 'No dish contains this yet' : `Dishes that contain ${allergen.name}`}
        </h2>
        <ul className="grid gap-1">
          {dishes.map((dish) => (
            <li key={dish.id}>
              <Link href={`/menu/${dish.slug}`}>{dish.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
