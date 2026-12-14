<template>
  <footer class="site-footer mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4">
    <span>© RUEBENRITTER</span><span>END OF COLLECTION</span><a href="#top">BACK TO TOP ↑</a>
  </footer>
</template>

<style scoped>
.site-footer {
  min-height: 120px;
  border-top: 1px solid var(--color-stone-400);
  color: var(--color-green-900);
  font-size: 11px;
  font-weight: 800;
}

@media (max-width: 700px) {
  .site-footer {
    padding: 30px 0;
    font-size: 9px;
  }
}
</style>