<script setup lang="ts">
withDefaults(
  defineProps<{
    pageName: string;
    description: string;
    icon?: string;
  }>(),
  {
    icon: "tabler:clock",
  },
);

const content = useContent();
const localePath = useLocalePath();

const comingSoon = computed(() => content.value.common.comingSoon);
</script>

<template>
  <section class="top-section flex flex-col section-gap">
    <!-- Main content -->
    <div
      class="mx-auto flex max-w-3xl flex-col items-center text-center content-gap py-10 sm:py-16 lg:py-20"
    >
      <!-- Decorative icon -->
      <div
        aria-hidden="true"
        class="relative flex size-36 sm:size-44 items-center justify-center"
      >
        <div class="absolute inset-0 rounded-full border border-primary/10" />

        <div
          class="absolute inset-[12%] rounded-full border border-primary/15"
        />

        <div
          class="absolute inset-[24%] rounded-full border border-primary/15 bg-primary/5"
        />

        <span
          class="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
        />

        <Icon :name="icon" class="relative size-12 sm:size-16 text-primary" />
      </div>

      <!-- Heading -->
      <div class="flex flex-col items-center gap-3 sm:gap-4">
        <SharedEyebrow :text="comingSoon.eyebrow" />

        <h1>
          {{ comingSoon.title }}

          <span class="block text-primary">
            {{ comingSoon.titleHighlight }}
          </span>
        </h1>

        <p class="max-w-xl">
          {{ description }}
        </p>
      </div>

      <!-- Navigation -->
      <div
        class="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
      >
        <NuxtLink
          :to="localePath('/')"
          class="button btn-primary w-full sm:w-auto"
        >
          <Icon name="tabler:arrow-left" class="size-5" />

          {{ comingSoon.homeBtn }}
        </NuxtLink>

        <NuxtLink
          :to="localePath('/services')"
          class="button btn-outline w-full sm:w-auto"
        >
          {{ comingSoon.servicesBtn }}

          <Icon name="tabler:arrow-up-right" class="size-5" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
