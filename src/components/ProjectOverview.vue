<script setup>
import projects from '../data/projects.js'
</script>

<template>
  <section id="work" class="overview" aria-labelledby="overview-title">
    <div class="overview-heading">
      <div>
        <p class="section-label">Selected work / Index</p>
        <h2 id="overview-title">An index of <em>things made.</em></h2>
      </div>
      <span class="project-count">{{ String(projects.length).padStart(2, '0') }} entries</span>
    </div>
    <div class="overview-grid">
      <a v-for="project in projects" :key="project.number" class="overview-card" :href="`#project-${project.number}`">
        <div class="card-top"><span>No. {{ project.number }}</span><span aria-hidden="true">↘</span></div>
        <div class="card-copy">
          <h3>{{ project.title }}</h3>
          <p>{{ project.description }}</p>
        </div>
        <div class="card-meta">
          <span>{{ project.tags[0] }} / {{ project.tags[2] }}</span>
          <span :aria-label="project.year ? `Year: ${project.year}` : 'Year not provided'">{{ project.year || 'Undated' }}</span>
        </div>
      </a>
    </div>
  </section>
</template>

<style scoped>
.overview { padding-top: 56px; }
.overview-heading { display: flex; justify-content: space-between; align-items: end; gap: 20px; margin-bottom: 28px; }
.section-label, .project-count, .card-top, .card-meta { font-size: 11px; font-weight: 800; text-transform: uppercase; }
.section-label { margin-bottom: 14px; color: var(--color-green-800); }
.overview-heading h2 { font-size: 32px; font-weight: 800; line-height: 1.15; }
.overview-heading h2 em { font-family: Georgia, serif; font-weight: 400; }
.project-count { white-space: nowrap; }
.overview-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.overview-card { display: flex; min-height: 230px; flex-direction: column; justify-content: space-between; gap: 28px; padding: 20px; border: 1px solid var(--color-stone-400); background: var(--color-stone-50); transition: background-color .2s, border-color .2s; }
.overview-card:hover { border-color: var(--color-green-950); background: white; }
.card-top, .card-meta { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.card-top span:last-child { font-size: 20px; line-height: 1; }
.card-copy h3 { font-size: 23px; font-weight: 800; line-height: 1.1; }
.card-copy p { max-width: 340px; margin-top: 10px; font-size: 14px; line-height: 1.5; }
.card-meta { color: var(--color-green-800); }
@media (max-width: 800px) { .overview-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 550px) {
  .overview { padding-top: 40px; }
  .overview-heading h2 { font-size: 27px; }
  .overview-grid { grid-template-columns: 1fr; }
  .overview-card { min-height: 190px; }
}
</style>