<script setup>
import { ref } from 'vue'

const props = defineProps({ showcase: { type: Object, required: true } })
const active = ref(0)
const thumbs = ref([])

function select(index) {
  const count = props.showcase.images.length
  active.value = (index + count) % count
  thumbs.value[active.value]?.focus()
}
</script>

<template>
  <article class="showcase">
    <div class="gallery">
      <div class="viewer">
        <img :src="showcase.images[active].src" :alt="showcase.images[active].alt" />
      </div>
      <ul v-if="showcase.images.length > 1" class="rail" :aria-label="`${showcase.title} images`">
        <li v-for="(image, index) in showcase.images" :key="image.src">
          <button
            :ref="(el) => (thumbs[index] = el)"
            type="button"
            class="thumb"
            :class="{ active: index === active }"
            :aria-current="index === active"
            :aria-label="`Show image ${index + 1}: ${image.alt}`"
            @click="select(index)"
            @keydown.down.prevent="select(index + 1)"
            @keydown.right.prevent="select(index + 1)"
            @keydown.up.prevent="select(index - 1)"
            @keydown.left.prevent="select(index - 1)"
          >
            <img :src="image.thumb" alt="" loading="lazy" />
          </button>
        </li>
      </ul>
    </div>

    <div class="info">
      <div class="meta">
        <span>{{ showcase.category }}</span>
        <span v-if="showcase.year">{{ showcase.year }}</span>
      </div>
      <h3>{{ showcase.title }}</h3>
      <p>{{ showcase.description }}</p>
      <ul class="tags">
        <li v-for="tag in showcase.tags" :key="tag">{{ tag }}</li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.showcase { border: 1px solid var(--color-stone-400); background: var(--color-stone-50); padding: 20px; }
.gallery { display: grid; grid-template-columns: minmax(0, 1fr) 160px; gap: 14px; }
.viewer { aspect-ratio: 16 / 9; background: var(--color-green-950); display: flex; }
.viewer img { width: 100%; height: 100%; object-fit: contain; }
.rail { height: 0; min-height: 100%; display: flex; flex-direction: column; gap: 10px; overflow-y: auto; list-style: none; }
.thumb { display: block; width: 100%; aspect-ratio: 16 / 9; padding: 0; border: 2px solid transparent; background: var(--color-green-950); cursor: pointer; opacity: .6; transition: opacity .2s, border-color .2s; }
.thumb:hover, .thumb:focus-visible { opacity: 1; }
.thumb.active { border-color: var(--color-sky-800); opacity: 1; }
.thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.info { margin-top: 20px; }
.meta { display: flex; gap: 12px; font-size: 11px; font-weight: 800; text-transform: uppercase; color: var(--color-sky-800); }
.info h3 { margin-top: 10px; font-size: 28px; font-weight: 800; line-height: 1.1; }
.info p { max-width: 720px; margin-top: 10px; font-size: 15px; line-height: 1.5; }
.tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; list-style: none; }
.tags li { padding: 4px 8px; border: 1px solid var(--color-stone-400); font-size: 11px; font-weight: 800; text-transform: uppercase; }
@media (max-width: 800px) {
  .gallery { grid-template-columns: 1fr; }
  .rail { height: auto; min-height: 0; flex-direction: row; overflow: auto hidden; }
  .thumb { width: 120px; }
}
</style>
