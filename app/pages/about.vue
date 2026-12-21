<script setup lang="ts">
const content = useContent();

const about = computed(() => content.value.about);
const cta = computed(() => content.value.about.cta);

useSeoMeta({
  title: () => about.value.seo.title,
  description: () => about.value.seo.description,

  ogTitle: () => about.value.seo.title,
  ogDescription: () => about.value.seo.description,
  ogType: "website",
});
</script>

<template>
  <main>
    <SectionsAboutHeroSection />
    <SectionsAboutApproachSection />
    <SectionsAboutExpertiseSection />
    <SectionsAboutGeographySection />
    <SharedCTASection v-bind="cta" />
  </main>
</template>