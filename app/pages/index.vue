<script setup lang="ts">
const content = useContent();
const home = computed(() => content.value.home.cta);

useHead(() => ({ title: `Alset Certification — ${content.value.nav.home}` }));

// Cycle the three brand accents across the services grid and the
// process teaser so the page doesn't read as one flat blue block.
</script>

<template>
  <SectionsHomeHeroSection />
  <SectionsHomeServicesSection />
  <SectionsHomeProccessSection />
  <SectionsHomeEaeuSection />
  <SectionsHomeAdvantagesSection />
  <SharedCTASection v-bind="home" />
</template>
