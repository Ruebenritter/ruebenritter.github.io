<script setup>
import ProjectCard from './ProjectCard.vue'
import projects from '../data/projects.js'
</script>

<template>
  <section id="work" class="work-section" aria-labelledby="work-title">
    <div class="section-heading">
      <div>
        <p class="eyebrow">THE GOOD STUFF / 01—03</p>
        <h2 id="work-title">Selected work<span>.</span></h2>
      </div>
      <p>A few things I've made<br />along the way. ↓</p>
    </div>

    <div class="project-list">
      <ProjectCard v-for="project in projects" :key="project.number" :project="project" />
    </div>
  </section>
</template>

<style scoped>
.work-section {
  padding-top: 130px;
}

.eyebrow {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .1em;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 20px;
  margin-bottom: 45px;
}

.section-heading h2 {
  margin-top: 20px;
  font-size: 82px;
  font-weight: 900;
  letter-spacing: 0;
  line-height: .96;
}

.section-heading h2 span {
  color: var(--color-orange-700);
}

.section-heading > p {
  font-size: 14px;
  line-height: 1.5;
}

.project-list {
  display: grid;
  gap: 20px;
}

@media (max-width: 700px) {
  .work-section {
    padding-top: 85px;
  }

  .section-heading h2 {
    font-size: 48px;
  }

  .section-heading > p {
    display: none;
  }
}
</style>