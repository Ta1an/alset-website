<script setup lang="ts">
const content = useContent();

const cases = computed(() => content.value.cases);
</script>

<template>
  <SectionsCasesHeroSection />

  <SectionsCasesCatalogSection />

  <SharedCTASection v-bind="cases.cta" />
</template>
