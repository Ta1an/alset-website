<script setup lang="ts">
const content = useContent();

const contacts = computed(() => content.value.contacts);

useSeoMeta({
  title: () => contacts.value.seo.title,
  description: () => contacts.value.seo.description,

  ogTitle: () => contacts.value.seo.title,
  ogDescription: () => contacts.value.seo.description,
  ogType: "website",
});
</script>

<template>
  <SectionsContactsHeroSection />
  <SectionsContactsСontactsSection />
</template>
