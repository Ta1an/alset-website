<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const catalog = computed(() => content.value.services.catalog);
</script>

<template>
  <section class="flex flex-col section-gap">
    <!-- Section heading -->
    <div class="flex flex-col items-start gap-3 sm:gap-4">
      <SharedEyebrow :text="catalog.eyebrow" />

      <h2 class="max-w-4xl">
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
        class="card group flex flex-col gap-4 sm:gap-6 transition-colors duration-300 hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-primary"
      >
        <!-- Card header -->
        <div class="flex items-center justify-between gap-4">
          <div
            class="flex size-12 sm:size-14 shrink-0 items-center justify-center rounded-2xl bg-bg-light text-primary shadow-md transition-colors duration-300 group-hover:bg-primary group-hover:text-white"
          >
            <Icon :name="item.icon" class="size-6 sm:size-7" />
          </div>

          <span class="text-sm font-semibold tracking-widest text-text-muted">
            {{ String(Number(index) + 1).padStart(2, "0") }}
          </span>
        </div>

        <!-- Card content -->
        <div class="flex flex-col gap-2 sm:gap-3">
          <h3>
            {{ item.title }}
          </h3>

          <p>
            {{ item.description }}
          </p>
        </div>

        <!-- Card footer -->
        <div
          class="mt-auto flex items-center justify-between gap-4 border-t border-border pt-4 text-primary"
        >
          <span class="text-sm font-semibold">
            {{ catalog.btn }}
          </span>

          <Icon
            name="tabler:arrow-up-right"
            class="size-5 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
        </div>
      </NuxtLink>
    </div>
  </section>
</template>
