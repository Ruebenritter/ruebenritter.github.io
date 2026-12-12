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