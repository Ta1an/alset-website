<script setup lang="ts">
const content = useContent();
const faq = computed(() => content.value.services.faq);
const cta = computed(() => content.value.services.cta);

useHead(() => ({
  title: `Alset Certification — ${content.value.nav.services}`,
}));
</script>

<template>
  <div>
    <SectionsServicesHeroSection />
    <SectionsServicesFeaturedSection />
    <SectionsServicesCatalogSection />
    <SectionsServicesClientsSection />
    <SharedFaqSection
      :eyebrow="faq.eyebrow"
      :title="faq.title"
      :title-highlight="faq.titleHighlight"
      :subtitle="faq.subtitle"
      :items="faq.items"
    />
    <SharedCTASection v-bind="cta" />
  </div>
</template>
