<script setup lang="ts">
definePageMeta({
  key: (route) => route.path,
});

const route = useRoute();
const content = useContent();

const service = computed(() => {
  const slug = route.params.slug;
  const details = content.value.serviceDetails;

  if (
    typeof slug !== "string" ||
    !Object.prototype.hasOwnProperty.call(details, slug)
  ) {
    throw createError({
      statusCode: 404,
      statusMessage: "Service not found",
      fatal: true,
    });
  }

  return details[slug as keyof typeof details];
});

useSeoMeta({
  title: () => service.value.seo.title,
  description: () => service.value.seo.description,

  ogTitle: () => service.value.seo.title,
  ogDescription: () => service.value.seo.description,
});
</script>

<template>
  <SectionsServiceDetailsHeroSection
    :service-name="service.name"
    v-bind="service.hero"
  />

  <SectionsServiceDetailsOverviewSection
    v-if="service.overview"
    v-bind="service.overview"
  />

  <SectionsServiceDetailsIncludesSection
    v-if="service.includes"
    v-bind="service.includes"
  />

  <SectionsServiceDetailsDocumentsSection
    v-if="service.documents"
    v-bind="service.documents"
  />

  <SectionsServiceDetailsProcessSection
    v-if="service.process"
    v-bind="service.process"
  />

  <SharedCTASection v-if="service.cta" v-bind="service.cta" />
</template>
