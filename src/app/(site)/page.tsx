// The home page. It shows the two things a user comes to do: reserve a table and see the menu. The
// title and intro come from the home page's record in /admin, never from a copy typed here, so a text
// changed in /admin is right at once.
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { Hero } from '@/components/site/Hero'
import { SITE_NAME } from '@/content/campus-cycle'
import config from '@/payload.config'

// Read the database on every visit, never once while the site is built: editors' changes then show
// at once, and the build needs no database.
export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayload({ config })
  const home = (await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1 })).docs[0]

  return (
    <div className="grid gap-section pt-6 sm:pt-10">
      <Hero
        title={home?.title ?? SITE_NAME}
        text={home?.intro}
        actions={
          <>
            <ButtonLink href="/reserve" size="lg">
              Reserve a table
            </ButtonLink>
            <ButtonLink href="/menu" size="lg" variant="secondary">
              See the menu
            </ButtonLink>
          </>
        }
      />
    </div>
  )
}
