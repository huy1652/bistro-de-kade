// What the menu pages share: the courses and the way a price is written, so /menu and each dish's
// page (/menu/<slug>) always say it the same way.

// The courses, in the order of a dinner. The value is what the dish stores; the label is what users see.
export const COURSES = [
  { value: 'starter', label: 'Starter' },
  { value: 'main', label: 'Main' },
  { value: 'dessert', label: 'Dessert' },
] as const

export function courseLabel(value: string) {
  return COURSES.find((course) => course.value === value)?.label ?? value
}

// A price in euro, written the same way on every page: "€14.50".
export function formatPrice(price: number) {
  return price.toLocaleString('en', { style: 'currency', currency: 'EUR' })
}
