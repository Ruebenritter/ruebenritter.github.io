<script setup>
defineProps({
  project: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article :id="`project-${project.number}`" class="project-card" :class="project.theme">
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

<style scoped>
.project-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 520px;
  padding: 14px;
  border: 1px solid var(--color-green-950);
  border-radius: 4px;
  background: var(--color-stone-50);
}

.project-copy {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px 6% 25px 4%;
}

.project-meta,
.art-label,
.art-bottom {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .1em;
}

.project-meta {
  display: flex;
  justify-content: space-between;
  gap: 15px;
}

.project-details {
  padding: 60px 0;
}

.project-details h3 {
  max-width: 500px;
  font-size: 64px;
  font-weight: 900;
  letter-spacing: 0;
  line-height: .96;
}

.project-details h3 span {
  color: var(--color-orange-700);
}

.project-details > p {
  max-width: 380px;
  margin-top: 25px;
  font-size: 16px;
  line-height: 1.6;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 28px;
}

.tags span {
  border: 1px solid var(--color-green-800);
  border-radius: 3px;
  padding: 8px 12px;
  font-size: 11px;
  font-weight: 700;
}

.project-link {
  width: fit-content;
  border-bottom: 1px solid;
  padding-bottom: 8px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .08em;
}

.project-link span {
  margin-left: 22px;
  font-size: 16px;
}

.project-art {
  position: relative;
  display: flex;
  overflow: hidden;
  min-height: 400px;
  flex-direction: column;
  justify-content: space-between;
  padding: 25px;
  border-radius: 5px;
}

.project-card.lime .project-art {
  background: var(--color-green-300);
}

.project-card.pink .project-art {
  background: var(--color-orange-300);
}

.project-card.blue .project-art {
  background: var(--color-sky-300);
}

.art-label {
  line-height: 1.5;
}

.art-mark {
  align-self: center;
  font-family: "Bricolage Grotesque", sans-serif;
  font-size: 220px;
  font-weight: 900;
  letter-spacing: 0;
  line-height: 1;
  transform: rotate(-12deg);
}

.art-bottom {
  display: flex;
  justify-content: space-between;
  align-items: end;
}

.art-bottom span {
  font-size: 30px;
  line-height: 1;
}

@media (max-width: 700px) {
  .project-card {
    position: relative;
    top: auto;
    grid-template-columns: 1fr;
  }

  .project-copy {
    min-height: 360px;
    padding: 20px 4%;
  }

  .project-details {
    padding: 45px 0;
  }

  .project-details h3 {
    font-size: 46px;
  }

  .project-art {
    min-height: 300px;
  }

  .art-mark {
    font-size: 160px;
  }
}
</style>