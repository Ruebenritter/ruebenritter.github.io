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
  font-size: 27px;
  font-weight: 900;
  letter-spacing: -3px;
}

.brand span {
  color: #8d78e9;
  margin-left: 4px;
}

.nav-github {
  border: 1px solid #24251f;
  border-radius: 100px;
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