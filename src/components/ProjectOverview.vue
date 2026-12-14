<script setup>
import projects from '../data/projects.js'
</script>

<template>
  <section id="work" class="overview" aria-labelledby="overview-title">
    <div class="overview-heading">
      <h2 id="overview-title">Project index</h2>
      <span>{{ String(projects.length).padStart(2, '0') }} PROJECTS</span>
    </div>
    <div class="overview-grid">
      <a v-for="project in projects" :key="project.number" class="overview-card" :class="project.theme" :href="`#project-${project.number}`">
        <div class="card-top"><span>{{ project.number }}</span><span aria-hidden="true">↘</span></div>
        <div class="card-copy">
          <h3>{{ project.title }}</h3>
          <p>{{ project.description }}</p>
        </div>
        <div class="card-meta">
          <div class="placeholders" aria-label="Project categories to be added">
            <span title="Engine" aria-label="Engine placeholder">E</span>
            <span title="Project type" aria-label="Project type placeholder">T</span>
            <span title="Language" aria-label="Language placeholder">L</span>
          </div>
          <span :aria-label="project.year ? `Year: ${project.year}` : 'Year not provided'">{{ project.year || '----' }}</span>
        </div>
      </a>
    </div>
  </section>
</template>

<style scoped>
.overview { padding-top: 30px; }
.overview-heading { display: flex; justify-content: space-between; align-items: baseline; gap: 20px; margin-bottom: 18px; }
.overview-heading h2 { font-size: 22px; font-weight: 800; }
.overview-heading > span, .card-top, .card-meta { font-size: 11px; font-weight: 800; letter-spacing: 0; }
.overview-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.overview-card { display: flex; min-height: 230px; flex-direction: column; justify-content: space-between; gap: 26px; padding: 20px; border: 1px solid var(--color-green-950); border-radius: 4px; transition: transform .2s, box-shadow .2s; }
.overview-card:hover { transform: translateY(-4px); box-shadow: 4px 4px 0 var(--color-green-950); }
.overview-card.lime { background: var(--color-green-300); }
.overview-card.pink { background: var(--color-orange-300); }
.overview-card.blue { background: var(--color-sky-300); }
.card-top, .card-meta { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.card-top span:last-child { font-size: 19px; line-height: 1; }
.card-copy h3 { font-size: 24px; font-weight: 800; line-height: 1.1; }
.card-copy p { max-width: 340px; margin-top: 10px; font-size: 14px; line-height: 1.45; }
.card-meta { padding-top: 14px; border-top: 1px solid var(--color-green-800); }
.placeholders { display: flex; gap: 6px; }
.placeholders span { display: grid; width: 24px; height: 24px; place-items: center; border: 1px solid currentColor; border-radius: 2px; font-size: 10px; }
@media (max-width: 800px) { .overview-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 550px) { .overview-grid { grid-template-columns: 1fr; } .overview-card { min-height: 200px; } }
</style>