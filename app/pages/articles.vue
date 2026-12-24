<script setup lang="ts">
const content = useContent();

const articles = computed(() => content.value.articles);
</script>

<template>
  <SectionsArticlesHeroSection />

  <SectionsArticlesCatalogSection />

  <SharedCTASection v-bind="articles.cta" />
</template>
