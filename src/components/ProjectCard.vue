<script setup>
defineProps({
  project: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article :id="`project-${project.number}`" class="project-card">
    <div class="project-copy">
      <div class="project-meta"><span>Entry {{ project.number }}</span><span>{{ project.category }}</span></div>
      <div class="project-details">
        <h3>{{ project.title }}</h3>
        <p>{{ project.description }}</p>
        <div class="tags"><span v-for="tag in project.tags" :key="tag">{{ tag }}</span></div>
      </div>
      <a class="project-link" :href="project.url">View on GitHub <span aria-hidden="true">↗</span></a>
    </div>
    <figure v-if="project.image" class="project-figure">
      <div class="image-mat"><img :src="project.image" :alt="project.imageAlt" /></div>
      <figcaption><span>Fig. {{ project.number }} / Gameplay</span><span>{{ project.title }}</span></figcaption>
    </figure>
    <div v-else class="project-folio" aria-hidden="true">
      <span>Selected work / {{ project.year || 'Undated' }}</span>
      <span class="folio-number">{{ project.number }}</span>
      <span class="folio-title">{{ project.title }}</span>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 7%;
  padding: 38px 0 64px;
  border-top: 1px solid var(--color-stone-400);
  scroll-margin-top: 24px;
}

.project-copy {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 340px;
}

.project-meta,
.project-figure figcaption,
.project-folio > span:first-child {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
}

.project-meta {
  display: flex;
  justify-content: space-between;
  gap: 15px;
}

.project-details {
  padding: 50px 0;
}

.project-details h3 {
  max-width: 500px;
  font-size: 48px;
  font-weight: 800;
  letter-spacing: 0;
  line-height: 1.02;
}

.project-details > p {
  max-width: 380px;
  margin-top: 20px;
  font-size: 16px;
  line-height: 1.6;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  margin-top: 24px;
}

.tags span {
  color: var(--color-green-800);
  font-size: 12px;
  font-weight: 700;
}

.project-link {
  width: fit-content;
  border-bottom: 1px solid;
  padding-bottom: 8px;
  font-size: 12px;
  font-weight: 800;
}

.project-link span {
  margin-left: 22px;
  font-size: 16px;
}

.project-figure {
  margin: 0;
}

.image-mat {
  display: flex;
  align-items: center;
  min-height: 300px;
  padding: 20px;
  background: var(--color-stone-200);
}

.image-mat img {
  display: block;
  width: 100%;
  height: auto;
}

.project-figure figcaption {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-top: 12px;
  color: var(--color-green-800);
}

.project-folio {
  display: flex;
  min-height: 340px;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px;
  background: var(--color-stone-200);
  color: var(--color-green-950);
}

.folio-number {
  align-self: center;
  font-family: Georgia, serif;
  font-size: 120px;
  font-style: italic;
  line-height: 1;
}

.folio-title {
  align-self: end;
  font-family: Georgia, serif;
  font-size: 17px;
  font-style: italic;
}

@media (max-width: 700px) {
  .project-card {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 28px 0 50px;
  }

  .project-copy {
    min-height: auto;
  }

  .project-details {
    padding: 36px 0;
  }

  .project-details h3 {
    font-size: 38px;
  }

  .project-folio {
    min-height: 240px;
  }

  .image-mat {
    min-height: 180px;
  }
}
</style>