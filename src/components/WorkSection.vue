<script setup>
import ProjectCard from './ProjectCard.vue'
import projects from '../data/projects.js'
</script>

<template>
  <section id="games" class="work-section" aria-labelledby="work-title">
    <h2 id="work-title" class="section-heading">Games</h2>

    <div class="project-list">
      <ProjectCard v-for="project in projects" :key="project.number" :project="project" />
    </div>
  </section>
</template>

<style scoped>
.work-section {
  padding-top: 100px;
  scroll-margin-top: 24px;
}

.section-heading {
  margin-bottom: 22px;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
}

.project-list {
  display: grid;
  gap: 20px;
}

@media (max-width: 700px) {
  .work-section {
    padding-top: 85px;
  }

}
</style>