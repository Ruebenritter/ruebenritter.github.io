<script setup>
import ShowcaseCard from './ShowcaseCard.vue'
import constructions from '../data/constructions.js'
import { slugify } from '../data/categories.js'

const groups = []
for (const entry of constructions) {
  let group = groups.find((item) => item.name === entry.category)
  if (!group) groups.push((group = { name: entry.category, id: slugify(entry.category), entries: [] }))
  group.entries.push(entry)
}
</script>

<template>
  <section v-for="group in groups" :id="group.id" :key="group.id" class="showcase-section" :aria-labelledby="`${group.id}-title`">
    <h2 :id="`${group.id}-title`" class="section-heading">{{ group.name }}</h2>
    <div class="showcase-list">
      <ShowcaseCard v-for="entry in group.entries" :key="entry.title" :showcase="entry" />
    </div>
  </section>
</template>

<style scoped>
.showcase-section { padding-top: 100px; scroll-margin-top: 24px; }
.section-heading { margin-bottom: 22px; font-size: 11px; font-weight: 800; text-transform: uppercase; }
.showcase-list { display: grid; gap: 20px; }
@media (max-width: 700px) { .showcase-section { padding-top: 85px; } }
</style>
