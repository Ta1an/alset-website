<script setup lang="ts">
const content = useContent();

const cases = computed(() => content.value.cases);
</script>

<template>
  <div class="flex flex-col section-gap">
    <CasesHeroSection />

    <CasesCatalogSection />

    <SharedCTASection v-bind="cases.cta" />
  </div>
</template>
