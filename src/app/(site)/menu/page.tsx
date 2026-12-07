// The menu, /menu, with a filter in the address: /menu?course=main&free=gluten lists only the main
// courses without gluten. The filter is a plain form that sends with GET, so it works without
// JavaScript, the Back button returns to it, and a filtered list can be bookmarked or shared.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { COURSES, courseLabel, formatPrice } from '@/lib/menu'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'The dishes of Bistro De Kade, with the allergens of each dish.',
}

// The address's ?course=... and ?free=... (Next.js passes them; a test may call the page without them).
type Props = { searchParams?: Promise<{ course?: string; free?: string }> }

export default async function MenuPage({ searchParams }: Props = {}) {
  const { course = '', free = '' } = (await searchParams) ?? {}
  const payload = await getPayload({ config })
  // The choices for the filters, and the ones chosen (none when the address names no known value).
  const chosenCourse = COURSES.find((item) => item.value === course)
  const allergens = (await payload.find({ collection: 'allergens', sort: 'name', depth: 0, limit: 100 })).docs
  const freeFrom = allergens.find((item) => item.slug === free)

  // The course is filtered by the database; depth 1 brings each dish's allergens with their names.
  const dishes = (
    await payload.find({
      collection: 'dishes',
      where: chosenCourse ? { course: { equals: chosenCourse.value } } : {},
      sort: 'title',
      depth: 1,
      limit: 200,
    })
  ).docs
  // "Free from" in plain JavaScript: leave out every dish that contains the chosen allergen.
  const shown = freeFrom
    ? dishes.filter((dish) => !(dish.allergens ?? []).some((item) => (typeof item === 'object' ? item.id : item) === freeFrom.id))
    : dishes
  const filtered = Boolean(chosenCourse || freeFrom)

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title="Menu" intro="Choose a course, and leave out the dishes with an allergen you cannot eat." />

      <form method="get" className="flex flex-wrap items-end gap-3">
        <div className="grid gap-2">
          <Label htmlFor="course">Course</Label>
          <NativeSelect id="course" name="course" defaultValue={chosenCourse?.value ?? ''}>
            <NativeSelectOption value="">Any course</NativeSelectOption>
            {COURSES.map((item) => (
              <NativeSelectOption key={item.value} value={item.value}>
                {item.label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="free">Free from</Label>
          <NativeSelect id="free" name="free" defaultValue={freeFrom?.slug ?? ''}>
            <NativeSelectOption value="">Any</NativeSelectOption>
            {allergens.map((item) => (
              <NativeSelectOption key={item.id} value={item.slug}>
                {item.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <Button type="submit">Show dishes</Button>
      </form>

      {/* role="status": a screen reader reads out how many dishes the filter left. */}
      <p role="status" className="font-semibold">
        {shown.length === 1 ? '1 dish' : `${shown.length} dishes`}
        {chosenCourse && ` · ${chosenCourse.label}`}
        {freeFrom && ` · free from ${freeFrom.name}`}
      </p>

      {shown.length === 0 && !filtered ? (
        <Notice tone="warning" label="Not online yet" className="max-w-3xl">
          <p>The menu is not online yet. Ask the bistro which dishes it serves tonight.</p>
        </Notice>
      ) : shown.length === 0 ? (
        <Notice tone="warning" label="No dish" className="max-w-3xl">
          <p>No dish matches this filter.</p>
          <ButtonLink href="/menu" variant="secondary" className="mt-2 w-fit">Show all dishes</ButtonLink>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {shown.map((dish) => {
            const names = (dish.allergens ?? []).flatMap((item) => (typeof item === 'object' ? [item.name] : []))
            return (
              <li key={dish.id} className="grid">
                <FramedCard title={dish.title} href={`/menu/${dish.slug}`} headingLevel="h2">
                  <p className="font-semibold">
                    {courseLabel(dish.course)} · {formatPrice(dish.price)}
                  </p>
                  <p className="text-ink-soft">Allergens: {names.length > 0 ? names.join(', ') : 'none listed'}</p>
                </FramedCard>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
