<template>
  <section id="about" class="about-section">
    <div>
      <p class="eyebrow">A note about the author</p>
      <h2>Play is a<br /><em>good place to start.</em></h2>
    </div>
    <div class="about-copy">
      <p>I'm Ruebenritter, a game developer who likes making things, trying ideas, and seeing where they go.</p>
      <a href="https://github.com/Ruebenritter">More on GitHub <span aria-hidden="true">↗</span></a>
    </div>
  </section>
</template>

<style scoped>
.eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
}

.about-section {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 50px;
  margin-top: 64px;
  padding: 60px 0 90px;
  border-top: 1px solid var(--color-stone-400);
}

.about-section h2 {
  margin-top: 20px;
  font-size: 52px;
  font-weight: 800;
  letter-spacing: 0;
  line-height: .96;
}

.about-section h2 em {
  font-family: Georgia, serif;
  font-weight: 400;
}

.about-copy {
  align-self: end;
  max-width: 360px;
  font-size: 18px;
  line-height: 1.6;
}

.about-copy a {
  display: inline-block;
  margin-top: 35px;
  border-bottom: 1px solid;
  padding-bottom: 8px;
  font-size: 12px;
  font-weight: 800;
}

.about-copy a:hover {
  text-decoration: underline;
  text-underline-offset: 5px;
}

@media (max-width: 700px) {
  .about-section {
    grid-template-columns: 1fr;
    gap: 35px;
    margin-top: 35px;
    padding: 45px 0 70px;
  }

  .about-section h2 {
    font-size: 38px;
  }
}
</style>