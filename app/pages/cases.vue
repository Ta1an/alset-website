<script setup lang="ts">
const content = useContent();

useSeoMeta({
  title: () => `${content.value.nav.cases} — Alset Certification`,
  robots: "noindex, follow",
});
</script>

<template>
  <SharedComingSoon
    :page-name="content.nav.cases"
    :description="content.cases.comingSoon"
    icon="tabler:briefcase"
  />
</template>
