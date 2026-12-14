<script setup>
import { Gamepad2, Mail, MapPin, MessageCircle, PawPrint } from '@lucide/vue'
</script>

<template>
  <header class="header-panel">
    <div class="site-header mx-auto max-w-360">
      <div class="masthead-title">
        <h1><em>Fragments And Selected Writings of <br></em>Leon Ferdinand Theodor Zeitler</h1>
      </div>

      <div class="portrait">
        <img src="../assets/images/portraits/Portrait45.png" alt="Portrait of Leon Ferdinand Theodor Zeitler with his dog" />
      </div>

      <div class="profile">
        <dl>
          <div><dt><Gamepad2 aria-hidden="true" /><span class="sr-only">Occupation</span></dt><dd>Game developer</dd></div>
          <div><dt><MapPin aria-hidden="true" /><span class="sr-only">Location</span></dt><dd>Regensburg, Germany</dd></div>
          <div><dt><Mail aria-hidden="true" /><span class="sr-only">Contact</span></dt><dd><a href="mailto:leon.zeitler@gmx.de">leon.zeitler@gmx.de</a></dd></div>
          <div><dt><span class="github-icon" aria-hidden="true"></span><span class="sr-only">GitHub</span></dt><dd><a href="https://github.com/Ruebenritter">Ruebenritter <span aria-hidden="true">↗</span></a></dd></div>
          <div><dt><PawPrint aria-hidden="true" /><span class="sr-only">Dog</span></dt><dd>Lawine dentata</dd></div>
          <div><dt><MessageCircle aria-hidden="true" /><span class="sr-only">Motto</span></dt><dd>"Don't quote me on that!"</dd></div>
        </dl>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header-panel {
  margin-inline: calc(-4% / .92);
  padding-inline: calc(4% / .92);
  background: linear-gradient(to bottom, #1b1b1b 0%, #3b3b3b 48%, #737373 100%);
  color: white;
}

.site-header {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(160px, .7fr) minmax(220px, .85fr);
  gap: 28px;
  align-items: stretch;
  padding: 42px 0 34px;
}

.masthead-title {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 30px;
}

.eyebrow {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0;
  text-transform: uppercase;
}

.eyebrow span,
h1 > span {
  color: var(--color-orange-700);
}

h1 {
  max-width: 620px;
  font-size: 48px;
  font-weight: 800;
  line-height: 1.04;
}

h1 em {
  font-family: Georgia, serif;
  font-weight: 400;
}

.portrait {
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.portrait img {
  max-width: 100%;
  height: auto;
  max-height: 280px;
  border: 1px solid;
  border-image: linear-gradient(to bottom, var(--color-stone-50), #1b1b1b) 1;
  object-fit: contain;
}

.profile {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 3px 0;
}

dl {
  margin: 0;
}

dl div {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  padding: 9px 0;
  font-size: 13px;
  line-height: 1.4;
}

dt { color: inherit; }
dt svg, .github-icon { display: block; width: 18px; height: 18px; }
.github-icon { background: currentColor; mask: url('../assets/icons/github-light.svg') center / contain no-repeat; }
dd { margin: 0; font-weight: 700; overflow-wrap: anywhere; }
dd a { text-decoration: underline; text-underline-offset: 3px; }

@media (max-width: 900px) {
  .site-header { grid-template-columns: minmax(0, 1fr) minmax(140px, .5fr); }
  .profile { grid-column: 1 / -1; }
  .profile dl { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 24px; }
}

@media (max-width: 600px) {
  .site-header { grid-template-columns: minmax(0, 1fr) 110px; gap: 18px; padding: 28px 0; }
  .masthead-title { gap: 22px; }
  h1 { font-size: 30px; }
  .profile dl { grid-template-columns: 1fr; }
}
</style>