<script setup>
import AboutSection from './components/AboutSection.vue'
import HeroSection from './components/HeroSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
import WorkSection from './components/WorkSection.vue'
</script>

<template>
  <div class="page-shell">
    <SiteHeader />

    <main id="top" class="mx-auto max-w-[1440px]">
      <HeroSection />
      <WorkSection />
      <AboutSection />
    </main>
    <SiteFooter />
  </div>
</template>
