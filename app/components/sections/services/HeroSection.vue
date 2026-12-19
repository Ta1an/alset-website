<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const hero = computed(() => content.value.services.hero);

useHead(() => ({
  title: `${content.value.nav.services} — Alset Certification`,
}));
</script>

<template>
  <section class="top-section flex flex-col section-gap">
    <div class="flex flex-col content-gap items-start">
      <SharedBreadcrumbs :items="[{ label: content.nav.services }]" />
      <div class="flex flex-col gap-3 sm:gap-4 max-w-6xl">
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

      <NuxtLink :to="localePath('/contacts')" class="button btn-primary group">
        {{ hero.ctaBtn }}

        <Icon
          name="tabler:arrow-up-right"
          class="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </NuxtLink>
    </div>

    <div
      class="grid grid-cols-1 md:grid-cols-2 border-y border-border divide-y md:divide-y-0 md:divide-x divide-border"
    >
      <a
        v-for="(item, index) in hero.navigation"
        :key="item.id"
        :href="`#${item.id}`"
        class="group grid grid-cols-[auto_auto_minmax(0,1fr)_auto] items-center gap-3 sm:gap-4 py-5 sm:py-6 md:px-5 lg:px-8 transition-colors duration-300 hover:bg-primary/5"
      >
        <!-- Number -->
        <span
          class="text-xs sm:text-sm font-semibold tracking-widest text-text-muted"
        >
          {{ String(Number(index) + 1).padStart(2, "0") }}
        </span>

        <!-- Icon -->
        <div
          class="flex size-11 shadow-s sm:size-14 shrink-0 items-center justify-center rounded-2xl bg-bg-light text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white"
        >
          <Icon :name="item.icon" class="size-6 sm:size-7" />
        </div>

        <!-- Text -->
        <div class="flex flex-col gap-1">
          <h4>
            {{ item.title }}
          </h4>

          <p class="text-sm text-text-muted">
            {{ item.description }}
          </p>
        </div>

        <!-- Arrow -->
        <Icon
          name="tabler:arrow-down-right"
          class="size-5 shrink-0 text-primary transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:translate-y-1"
        />
      </a>
    </div>
  </section>
</template>
