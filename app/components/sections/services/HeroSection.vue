<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const hero = computed(() => content.value.services.hero);

useSeoMeta({
  title: () => `${hero.value.seoTitle} | Alset Certification`,
  description: () => hero.value.seoDescription,
});
</script>

<template>
  <section
    class="top-section grid grid-cols-1 items-center section-gap lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]"
  >
    <!-- Heading -->
    <div class="flex flex-col gap-4 sm:gap-5">
      <SharedEyebrow :text="hero.eyebrow" />

      <h1>
        {{ hero.titleBefore }}

        <span class="text-primary">
          {{ hero.titleHighlight }}
        </span>

        {{ hero.titleAfter }}
      </h1>
    </div>

    <!-- Description and CTA -->
    <div
      class="flex flex-col items-start gap-4 sm:gap-5 lg:border-l-2 lg:border-primary/30 lg:pl-6"
    >
      <p class="max-w-xl">
        {{ hero.subtitle }}
      </p>

      <NuxtLink :to="localePath('/contacts')" class="button btn-primary group">
        {{ hero.ctaBtn }}

        <Icon
          name="tabler:arrow-up-right"
          class="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
        />
      </NuxtLink>
    </div>

    <!-- Section navigation -->
    <nav
      :aria-label="hero.eyebrow"
      class="grid grid-cols-1 border-y border-border divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0 lg:col-span-2"
    >
      <a
        v-for="(item, index) in hero.navigation"
        :key="item.id"
        :href="`#${item.id}`"
        class="group grid grid-cols-[auto_auto_minmax(0,1fr)_auto] items-center gap-3 py-5 transition-colors duration-300 hover:bg-primary/5 sm:gap-4 sm:py-6 md:px-5 lg:px-8"
      >
        <!-- Number -->
        <span
          class="text-xs font-medium tracking-widest text-text-muted sm:text-sm"
        >
          {{ String(Number(index) + 1).padStart(2, "0") }}
        </span>

        <!-- Icon -->
        <div
          class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-bg-light text-primary shadow-sm transition-colors duration-300 group-hover:bg-primary/10 sm:size-14"
        >
          <Icon :name="item.icon" class="size-6 sm:size-7" />
        </div>

        <!-- Text -->
        <div class="flex min-w-0 flex-col gap-1">
          <span
            class="font-heading text-base font-semibold"
          >
            {{ item.title }}
          </span>

          <span class="text-sm leading-relaxed text-text-muted">
            {{ item.description }}
          </span>
        </div>

        <!-- Arrow -->
        <Icon
          name="tabler:arrow-down-right"
          class="size-5 shrink-0 text-primary transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </nav>
  </section>
</template>
