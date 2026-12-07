// One dish, /menu/<slug>: one side of the many-to-many. It lists the dish's allergens, each a link to
// the allergen's page (/allergens/<slug>), which lists the dishes back through its join.
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { imageFrom } from '@/lib/format'
import { courseLabel, formatPrice } from '@/lib/menu'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findDish = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({ collection: 'dishes', where: { slug: { equals: slug } }, depth: 1, limit: 1 })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dish = await findDish((await params).slug)
  return dish ? { title: dish.title, description: dish.description } : {}
}

export default async function DishPage({ params }: Props) {
  const dish = await findDish((await params).slug)
  if (!dish) notFound()
  const allergens = (dish.allergens ?? []).filter((item) => typeof item === 'object')
  const photo = imageFrom(dish.photo)

  return (
    <article className="grid gap-block pb-6">
      <div>
        <ParentLink href="/menu" label="Menu" current={dish.title} />
        {/* The photo's alt text is the dish's title: it says what the photo shows. */}
        <PageTitle title={dish.title} image={photo && { src: photo.src, alt: dish.title }} className="mt-3 sm:mt-4" />
      </div>

      <section aria-labelledby="dish" className="grid max-w-3xl gap-3">
        <h2 id="dish" className="text-2xl">
          {courseLabel(dish.course)} · {formatPrice(dish.price)}
        </h2>
        <p>{dish.description}</p>
      </section>

      <section aria-labelledby="allergens" className="grid max-w-3xl gap-3">
        <h2 id="allergens" className="text-2xl">Allergens</h2>
        {allergens.length === 0 ? (
          <p>No listed allergens</p>
        ) : (
          <ul className="grid gap-1">
            {allergens.map((item) => (
              <li key={item.id}>
                <Link href={`/allergens/${item.slug}`}>{item.name}</Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  )
}
