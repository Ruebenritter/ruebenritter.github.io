<template>
  <header class="site-header mx-auto flex max-w-[1440px] items-center justify-between">
    <a class="brand" href="#top" aria-label="Ruebenritter, back to top">RR<span>✳</span></a>
    <nav class="flex items-center gap-6 sm:gap-10" aria-label="Main navigation">
      <a href="#work">Work</a>
      <a href="#about">About</a>
      <a class="nav-github" href="https://github.com/Ruebenritter">GitHub <span aria-hidden="true">↗</span></a>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  height: 90px;
  font-size: 13px;
  font-weight: 700;
}

.site-header nav a:hover {
  text-decoration: underline;
  text-underline-offset: 5px;
}

.brand {
  font-family: "Bricolage Grotesque", sans-serif;
  font-size: 27px;
  font-weight: 900;
  letter-spacing: 0;
}

.brand span {
  color: var(--color-orange-700);
  margin-left: 4px;
}

.nav-github {
  border: 1px solid var(--color-green-950);
  border-radius: 3px;
  padding: 11px 17px;
}

.nav-github span {
  margin-left: 5px;
}

@media (max-width: 700px) {
  .site-header {
    height: 75px;
  }
}
</style>