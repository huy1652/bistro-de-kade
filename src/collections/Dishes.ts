import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// A dish on the bistro's menu. Its allergens are stored here, on the dish; each allergen reads its
// dishes back with a join (src/collections/Allergens.ts), so the link is kept in one place only.
export const Dishes: CollectionConfig = {
  slug: 'dishes',
  labels: { singular: 'Dish', plural: 'Dishes' },
  admin: { useAsTitle: 'title' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slug,
    { name: 'description', type: 'textarea', required: true },
    {
      name: 'price',
      type: 'number',
      required: true,
      min: 0,
      admin: { description: 'Price in euro, for example 14.5' },
    },
    {
      name: 'course',
      type: 'select',
      required: true,
      options: [
        { label: 'Starter', value: 'starter' },
        { label: 'Main', value: 'main' },
        { label: 'Dessert', value: 'dessert' },
      ],
    },
    // Not required: a new dish can go on the menu before it has a photo.
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'allergens', type: 'relationship', relationTo: 'allergens', hasMany: true },
  ],
}
