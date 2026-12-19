<script setup lang="ts">
const content = useContent();

useSeoMeta({
  title: () => `${content.value.nav.articles} — Alset Certification`,
  robots: "noindex, follow",
});
</script>

<template>
  <SharedComingSoon
    :page-name="content.nav.articles"
    :description="content.articles.comingSoon"
    icon="tabler:book-2"
  />
</template>
