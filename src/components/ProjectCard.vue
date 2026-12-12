<script setup>
defineProps({
  project: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="project-card" :class="project.theme">
    <div class="project-copy">
      <div class="project-meta"><span>{{ project.category }}</span><span>{{ project.number }} / 03</span></div>
      <div class="project-details">
        <h3>{{ project.title }}<span>.</span></h3>
        <p>{{ project.description }}</p>
        <div class="tags"><span v-for="tag in project.tags" :key="tag">{{ tag }}</span></div>
      </div>
      <a class="project-link" :href="project.url">VIEW ON GITHUB <span aria-hidden="true">↗</span></a>
    </div>
    <div class="project-art" aria-hidden="true">
      <span class="art-label">A LITTLE SOMETHING<br />MADE TO PLAY</span>
      <span class="art-mark">{{ project.mark }}</span>
      <span class="art-bottom">RUEBENRITTER <span>✳</span></span>
    </div>
  </article>
</template>