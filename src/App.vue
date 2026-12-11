<script setup>
const projects = [
  {
    number: '01',
    title: 'Genki Goon',
    category: 'GAME JAM / GODOT',
    description: 'A Crazy Chicken-inspired game made for the Dokibird Game Jam 2025.',
    tags: ['Godot', 'C#', 'Game jam'],
    url: 'https://github.com/Ruebenritter/genkigoon',
    theme: 'lime',
    mark: 'GG',
  },
  {
    number: '02',
    title: 'Cards of Connection',
    category: 'GAME JAM / UNITY',
    description: 'A cute dating card game with increasingly questionable options, made for Global Game Jam 2024.',
    tags: ['Unity', 'C#', 'Card game'],
    url: 'https://github.com/Ruebenritter/cards-of-connection-game',
    theme: 'pink',
    mark: '♥',
  },
  {
    number: '03',
    title: 'The One Button Game',
    category: 'GAME JAM / GODOT',
    description: 'A submission for the GDR Summer Game Jam.',
    tags: ['Godot', 'GDScript', 'Game jam'],
    url: 'https://github.com/Ruebenritter/theonebuttongame',
    theme: 'blue',
    mark: '1',
  },
]
</script>

<template>
  <div class="page-shell">
    <header class="site-header mx-auto flex max-w-[1440px] items-center justify-between">
      <a class="brand" href="#top" aria-label="Ruebenritter, back to top">RR<span>✳</span></a>
      <nav class="flex items-center gap-6 sm:gap-10" aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a class="nav-github" href="https://github.com/Ruebenritter">GitHub <span aria-hidden="true">↗</span></a>
      </nav>
    </header>

    <main id="top" class="mx-auto max-w-[1440px]">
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

      <section id="work" class="work-section" aria-labelledby="work-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow">THE GOOD STUFF / 01—03</p>
            <h2 id="work-title">Selected work<span>.</span></h2>
          </div>
          <p>A few things I've made<br />along the way. ↓</p>
        </div>

        <div class="project-list">
          <article v-for="project in projects" :key="project.number" class="project-card" :class="project.theme">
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
        </div>
      </section>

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
    </main>
    <footer class="site-footer mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4">
      <span>© RUEBENRITTER</span><span>MADE FOR THE LOVE OF PLAY ✳</span><a href="#top">BACK TO TOP ↑</a>
    </footer>
  </div>
</template>
