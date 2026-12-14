<script setup>
defineProps({
  card: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="basic-card bg-white border border-stone-200 rounded-lg p-4">
    <h3 class="text-stone-900 font-semibold">{{ card.title }}</h3>
    <p class="text-stone-600">{{ card.description }}</p>
  </article>
  <button class="bg-green-700 hover:bg-green-800 active:bg-green-900 text-white">Click Me</button>
</template>