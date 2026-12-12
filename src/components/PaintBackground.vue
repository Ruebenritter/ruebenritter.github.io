<script setup>
const colors = ['#d95d39', '#e9b44c', '#568a85', '#5673a6']
let seed = 42

function random() {
  seed = (seed * 1664525 + 1013904223) >>> 0
  return seed / 4294967296
}

const droplets = Array.from({ length: 90 }, () => {
  const x = (random() * 100).toFixed(2)
  const y = (random() * 100).toFixed(2)
  const width = (2 + random() * 9).toFixed(1)
  const height = (2 + random() * 7).toFixed(1)
  const color = colors[Math.floor(random() * colors.length)]

  return `radial-gradient(ellipse ${width}px ${height}px at ${x}% ${y}%, ${color} 0 65%, transparent 100%)`
}).join(', ')
</script>

<template>
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 overflow-hidden bg-[#f3f0e9]"
  >
    <!-- Fine crosshatch gives the surface a canvas-like texture. -->
    <div class="canvas-texture absolute inset-0 opacity-30" />

    <!-- The mask keeps the center quieter than the edges. -->
    <div
      class="paint-mask absolute inset-0 opacity-75"
      :style="{ backgroundImage: droplets }"
    />
  </div>
</template>

<style scoped>
.canvas-texture {
  background-image:
    repeating-linear-gradient(
      0deg,
      transparent 0 2px,
      rgb(75 65 55 / 8%) 2px 3px
    ),
    repeating-linear-gradient(
      90deg,
      transparent 0 2px,
      rgb(75 65 55 / 6%) 2px 3px
    );
}

.paint-mask {
  mask-image: radial-gradient(
    ellipse at center,
    transparent 15%,
    black 85%
  );
  -webkit-mask-image: radial-gradient(
    ellipse at center,
    transparent 15%,
    black 85%
  );
}
</style>