<template>
  <section id="about" class="about-section">
    <div>
      <p class="eyebrow">A LITTLE ABOUT ME</p>
      <h2>Play is a<br /><span>good place to start.</span></h2>
    </div>
    <div class="about-copy">
      <p>I'm Ruebenritter, a game developer who likes making things, trying ideas, and seeing where they go.</p>
      <a href="https://github.com/Ruebenritter">MORE ON GITHUB <span aria-hidden="true">↗</span></a>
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
  letter-spacing: .1em;
}

.about-section {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 50px;
  margin-top: 130px;
  padding: 75px 5%;
  border-radius: 4px;
  background: var(--color-green-900);
  color: var(--color-stone-50);
}

.about-section h2 {
  margin-top: 20px;
  font-size: 72px;
  font-weight: 900;
  letter-spacing: 0;
  line-height: .96;
}

.about-section h2 span {
  color: var(--color-sky-300);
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
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .1em;
}

.about-copy a:hover {
  text-decoration: underline;
  text-underline-offset: 5px;
}

@media (max-width: 700px) {
  .about-section {
    grid-template-columns: 1fr;
    gap: 35px;
    margin-top: 85px;
    padding: 50px 7%;
  }

  .about-section h2 {
    font-size: 44px;
  }
}
</style>