<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-topline"><span>INDEPENDENT GAME DEVELOPER</span><span>PORTFOLIO / GAME DEV</span></div>
    <div class="hero-content">
      <p class="eyebrow"><span class="status-dot"></span> HELLO, I'M RUEBENRITTER</p>
      <h1 id="hero-title">Making games.<br /><span>Having fun.</span></h1>
      <div class="hero-bottom">
        <p>Experiments, game jams, and little worlds made with a lot of curiosity.</p>
        <a class="round-link" href="#work" aria-label="Scroll to selected work">↓</a>
      </div>
    </div>
    <div class="hero-decoration" aria-hidden="true">✳</div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  min-height: 570px;
  padding: 28px 4.5% 48px;
  border-radius: 4px;
  color: var(--color-green-950);
  background: var(--color-sky-300);
}

.hero-topline,
.eyebrow {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .1em;
}

.hero-topline {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  border-bottom: 1px solid var(--color-green-800);
  padding-bottom: 18px;
}

.hero-content {
  position: relative;
  z-index: 1;
  padding-top: 114px;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
}

.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--color-orange-700);
}

h1 {
  margin-top: 27px;
  font-family: "Bricolage Grotesque", sans-serif;
  font-size: 96px;
  font-weight: 900;
  letter-spacing: 0;
  line-height: .96;
}

h1 span {
  color: var(--color-orange-800);
}

.hero-bottom {
  display: flex;
  max-width: 660px;
  align-items: end;
  justify-content: space-between;
  gap: 25px;
  margin-top: 48px;
}

.hero-bottom p {
  max-width: 340px;
  font-size: 18px;
  line-height: 1.45;
}

.round-link {
  display: grid;
  width: 56px;
  height: 56px;
  flex: none;
  place-items: center;
  border: 1px solid currentColor;
  border-radius: 50%;
  font-size: 25px;
  transition: background .2s, color .2s;
}

.round-link:hover {
  color: var(--color-white);
  background: var(--color-green-950);
}

.hero-decoration {
  position: absolute;
  right: 4%;
  bottom: -180px;
  color: var(--color-green-600);
  font-size: 480px;
  line-height: 1;
  transform: rotate(-15deg);
}

@media (max-width: 700px) {
  .hero {
    min-height: 570px;
    padding: 24px 6% 35px;
  }

  .hero-topline {
    font-size: 9px;
  }

  .hero-content {
    padding-top: 115px;
  }

  h1 {
    font-size: 48px;
  }

  .hero-decoration {
    top: 70px;
    right: 6%;
    bottom: auto;
    font-size: 100px;
  }
}
</style>