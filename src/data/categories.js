import projects from './projects.js'
import constructions from './constructions.js'

export const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const categories = [{ name: 'Games', id: 'games', count: projects.length }]

for (const entry of constructions) {
  const id = slugify(entry.category)
  const existing = categories.find((category) => category.id === id)
  if (existing) existing.count += 1
  else categories.push({ name: entry.category, id, count: 1 })
}

export default categories
