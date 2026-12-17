<script setup>
import AboutSection from './components/AboutSection.vue'
import ProjectOverview from './components/ProjectOverview.vue'
import ShowcaseSection from './components/ShowcaseSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
import WorkSection from './components/WorkSection.vue'
</script>

<template>
  <div id="top" class="page-shell">
    <SiteHeader />

    <main class="mx-auto max-w-[1440px]">
      <ProjectOverview />
      <WorkSection />
      <ShowcaseSection />
      <AboutSection />
    </main>
    <SiteFooter />
  </div>
</template>
