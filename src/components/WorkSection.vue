<script setup>
import ProjectCard from './ProjectCard.vue'
import projects from '../data/projects.js'
import BasicCard from './BasicCard.vue';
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
        <BasicCard id="basic-card" :card="{ title: 'Basic Card Title', description: 'This is a basic card description.' }" />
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
  font-size: clamp(54px, 7vw, 96px);
  font-weight: 900;
  letter-spacing: -.065em;
  line-height: .96;
}

.section-heading h2 span {
  color: #9e8ae9;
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

  .section-heading > p {
    display: none;
  }
}
</style>