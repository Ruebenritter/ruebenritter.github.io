<template>
  <header class="site-header mx-auto max-w-[1440px]">
    <div class="masthead-title">
      <p class="eyebrow">Selected work<span>.</span></p>
      <h1>The Selected <em>writings</em> of Leon Ferdinand Theodor Zeitler<span>.</span></h1>
    </div>

    <div class="portrait">
      <img src="../assets/images/prtrait-deb.jpg" alt="Portrait of Leon Ferdinand Theodor Zeitler" />
    </div>

    <div class="profile">
      <p class="profile-heading">THE DETAILS</p>
      <dl>
        <div><dt>Occupation</dt><dd>Game developer</dd></div>
        <div><dt>Location</dt><dd>Not provided</dd></div>
        <div><dt>Contact</dt><dd>Not provided</dd></div>
        <div><dt>GitHub</dt><dd><a href="https://github.com/Ruebenritter">Ruebenritter <span aria-hidden="true">↗</span></a></dd></div>
      </dl>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(160px, .7fr) minmax(220px, .85fr);
  gap: 28px;
  align-items: stretch;
  padding: 42px 0 34px;
  border-bottom: 1px solid var(--color-green-950);
}

.masthead-title {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 30px;
}

.eyebrow,
.profile-heading {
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
  min-height: 220px;
  overflow: hidden;
  background: var(--color-stone-200);
}

.portrait img {
  width: 100%;
  height: 100%;
  max-height: 280px;
  object-fit: cover;
  object-position: center 28%;
}

.profile {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  padding: 3px 0;
}

.profile-heading {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

dl {
  margin: 0;
}

dl div {
  display: grid;
  grid-template-columns: 90px minmax(0, 1fr);
  gap: 8px;
  padding: 9px 0;
  border-top: 1px solid var(--color-stone-300);
  font-size: 13px;
  line-height: 1.4;
}

dt { color: var(--color-green-800); }
dd { margin: 0; font-weight: 700; }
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
  .portrait { min-height: 180px; }
  .profile dl { grid-template-columns: 1fr; }
}
</style>