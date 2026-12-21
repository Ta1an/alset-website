<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const catalog = computed(() => content.value.services.catalog);
</script>

<template>
  <section id="catalog" class="flex flex-col section-gap scroll-mt-28">
    <!-- Section heading -->
    <div class="flex flex-col items-start gap-4 sm:gap-5">
      <SharedEyebrow :text="catalog.eyebrow" />

      <h2>
        {{ catalog.title }}
      </h2>

      <p class="max-w-2xl">
        {{ catalog.subtitle }}
      </p>
    </div>

    <!-- Services grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 card-gap">
      <NuxtLink
        v-for="(item, index) in catalog.items"
        :key="item.slug"
        :to="localePath(`/services/${item.slug}`)"
        class="card group flex flex-col gap-4 sm:gap-5 border-2 border-transparent transition-colors duration-300 hover:border-primary/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <!-- Card header -->
        <div class="flex items-center justify-between gap-4">
          <div
            class="flex size-12 sm:size-14 shrink-0 items-center justify-center rounded-xl bg-bg-light text-primary shadow-sm shadow-black/20 transition-colors duration-300 group-hover:bg-primary/10"
          >
            <Icon
              :name="item.icon"
              class="size-6 sm:size-7"
              aria-hidden="true"
            />
          </div>

          <span
            class="text-xs sm:text-sm font-medium tracking-widest text-text-muted"
            aria-hidden="true"
          >
            {{ String(Number(index) + 1).padStart(2, "0") }}
          </span>
        </div>

        <h3>
          {{ item.title }}
        </h3>

        <p class="text-base">
          {{ item.description }}
        </p>

        <!-- Card footer -->
        <div
          class="mt-auto flex items-center justify-between gap-4 border-t border-border pt-4 text-primary transition-colors duration-300 group-hover:border-primary/30"
        >
          <span class="text-sm font-medium">
            {{ catalog.btn }}
          </span>

          <div
            class="flex size-9 shrink-0 items-center justify-center rounded-full transition duration-300 group-hover:bg-primary/10 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          >
            <Icon
              name="tabler:arrow-up-right"
              class="size-5"
              aria-hidden="true"
            />
          </div>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>
