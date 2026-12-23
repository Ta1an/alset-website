<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const hero = computed(() => content.value.home.hero);

useHead(() => ({
  title: `Alset Certification — ${content.value.nav.home}`,
}));
const images = [
  {
    src: "/images/hero-1.jpg",
    alt: "Флакон биологически активной добавки",
  },
  {
    src: "/images/hero-2.jpg",
    alt: "Капсулы и образцы продукции",
  },
  {
    src: "/images/hero-3.jpg",
    alt: "Документы для регистрации БАД",
  },
];
</script>

<template>
  <section class="top-section overflow-hidden grid lg:grid-cols-2 gap-section">
    <!-- Left content -->
    <div class="flex flex-col gap-content">
      <div class="flex flex-col gap-4 sm:gap-5">
        <SharedEyebrow :text="hero.eyebrow" />
      <h1>
        {{ hero.titleBefore }}
        <span class="text-primary">
          {{ hero.titleHighlight }}
        </span>
        {{ hero.titleAfter }}
      </h1>

      <p class="max-w-xl">
        {{ hero.subtitle }}
      </p>
      </div>

      <!-- EAEU coverage -->
      <div class="flex flex-wrap items-center gap-3">
        <div class="flex items-center gap-2">
          <Icon
            v-for="country in hero.coverage.countries"
            :key="country.code"
            :name="`flag:${country.code}-4x3`"
            :aria-label="country.name"
            :title="country.name"
            class="h-5 w-7 rounded-xs shadow-sm shadow-black/20"
          />
        </div>

        <span class="text-sm font-medium text-secondary">
          {{ hero.coverage.title }}
        </span>
      </div>

      <!-- CTA buttons -->
      <div class="flex flex-wrap items-center gap-3 sm:gap-4">
        <NuxtLink
          :to="localePath('/contacts')"
          class="button btn-primary group"
        >
          {{ hero.primary }}
          <Icon
            name="tabler:arrow-right"
            class="transition-transform duration-300 group-hover:translate-x-1"
          />
        </NuxtLink>

        <a href="#process" class="button btn-outline">
          {{ hero.secondary }}
        </a>
      </div>

      <!-- Statistics -->
      <div
        class="grid grid-cols-3 gap-card border-t border-border pt-4"
      >
        <div
          v-for="(stat, index) in hero.stats"
          :key="index"
          class="flex flex-col"
        >
          <span
            class="text-[clamp(1.5rem,2vw,2rem)] font-heading font-semibold text-secondary"
          >
            {{ stat.n }}
          </span>

          <span class="text-sm leading-relaxed text-text-muted">
            {{ stat.l }}
          </span>
        </div>
      </div>
    </div>

    <!-- Right visual -->
    <div class="md:grid grid-cols-2 gap-card hidden">
      <!-- Main image: spans two columns -->
      <div
        class="relative col-span-2 overflow-hidden rounded-3xl shadow-md shadow-black/20 group"
      >
        <img
          :src="images[0]?.src"
          :alt="images[0]?.alt"
          class="object-cover h-full w-full"
          fetchpriority="high"
        />
      </div>

      <!-- Secondary images -->
      <div
        v-for="img in images.slice(1)"
        :key="img.src"
        class="relative overflow-hidden rounded-outer shadow-md shadow-black/20"
      >
        <img
          :src="img.src"
          :alt="img.alt"
          class="object-cover h-full w-full"
          loading="lazy"
        />
      </div>
    </div>

    <!-- Pillars -->
  </section>
</template>
