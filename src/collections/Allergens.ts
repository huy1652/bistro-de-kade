import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// An allergen, such as gluten or nuts. Its page lists the dishes that contain it, so a guest with an
// allergy can check the menu before coming.
export const Allergens: CollectionConfig = {
  slug: 'allergens',
  labels: { singular: 'Allergen', plural: 'Allergens' },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'description', type: 'textarea' },
    // The other side of the many-to-many: read back from each dish's allergens, never stored here.
    { name: 'dishes', type: 'join', collection: 'dishes', on: 'allergens' },
  ],
}
