<script setup>
import categories from '../data/categories.js'
</script>

<template>
  <section id="work" class="overview" aria-labelledby="overview-title">
    <div class="overview-heading">
      <div>
        <h3 id="overview-title">Categories</h3>
      </div>
      <span class="project-count">{{ String(categories.length).padStart(2, '0') }} categories</span>
    </div>
    <div class="overview-grid">
      <a v-for="(category, index) in categories" :key="category.id" class="overview-card" :href="`#${category.id}`">
        <div class="card-top"><span>No. {{ String(index + 1).padStart(2, '0') }}</span><span aria-hidden="true">↘</span></div>
        <div class="card-copy">
          <h3>{{ category.name }}</h3>
        </div>
        <div class="card-meta">
          <span>{{ category.count }} {{ category.count === 1 ? 'entry' : 'entries' }}</span>
        </div>
      </a>
    </div>
  </section>
</template>

<style scoped>
.overview { padding-top: 56px; }
.overview-heading { display: flex; justify-content: space-between; align-items: center; gap: 20px; margin-bottom: 28px; }
.section-label, .project-count, .card-top, .card-meta { font-size: 11px; font-weight: 800; text-transform: uppercase; }
.section-label { margin-bottom: 14px; color: var(--color-sky-800); }
.overview-heading h3 { font-family: inherit; font-size: 11px; font-weight: 800; text-transform: uppercase; }
.project-count { white-space: nowrap; }
.overview-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.overview-card { display: flex; min-height: 230px; flex-direction: column; justify-content: space-between; gap: 28px; padding: 20px; border: 1px solid var(--color-stone-400); background: var(--color-stone-50); transition: background-color .2s, border-color .2s; }
.overview-card:hover { border-color: var(--color-green-950); background: white; }
.card-top, .card-meta { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.card-top span:last-child { font-size: 20px; line-height: 1; }
.card-copy h3 { font-size: 23px; font-weight: 800; line-height: 1.1; }
.card-copy p { max-width: 340px; margin-top: 10px; font-size: 14px; line-height: 1.5; }
.card-meta { color: var(--color-sky-800); }
@media (max-width: 800px) { .overview-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 550px) {
  .overview { padding-top: 40px; }
  .overview-grid { grid-template-columns: 1fr; }
  .overview-card { min-height: 190px; }
}
</style>