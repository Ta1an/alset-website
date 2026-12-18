<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const services = computed(() => content.value.services.hero);

useHead(() => ({
  title: `${content.value.nav.services} — Alset Certification`,
}));
</script>

<template>
  <section
    class="top-section flex flex-col items-center text-center content-gap"
  >
    <!-- Heading group -->
    <div class="flex flex-col items-center gap-3 sm:gap-4">
      <SharedEyebrow :text="services.eyebrow" />

      <h1 class="max-w-5xl">
        {{ services.title }}
      </h1>

      <p class="max-w-3xl">
        {{ services.subtitle }}
      </p>
    </div>

    <!-- CTA -->
    <NuxtLink :to="localePath('/contacts')" class="button btn-primary">
      {{ services.ctaBtn }}

      <Icon name="tabler:arrow-right" class="text-lg" />
    </NuxtLink>
  </section>
</template>
