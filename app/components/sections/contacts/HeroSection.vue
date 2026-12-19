<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const hero = computed(() => content.value.contacts.hero);
</script>

<template>
  <section class="top-section flex flex-col content-gap">
    <SharedBreadcrumbs :items="[{ label: content.nav.contacts }]" />

    <!-- Main composition -->
    <div
      class="grid grid-cols-1 items-end lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] section-gap"
    >
      <!-- Heading -->
      <div class="flex min-w-0 flex-col items-start gap-3 sm:gap-4">
        <SharedEyebrow :text="hero.eyebrow" />

        <h1>
          {{ hero.titleBefore }}

          <span class="block text-primary">
            {{ hero.titleHighlight }}
          </span>
        </h1>
      </div>

      <!-- Description -->
      <div class="flex min-w-0 flex-col items-start gap-4 sm:gap-5">
        <p class="max-w-xl">
          {{ hero.subtitle }}
        </p>

        <!-- Remote work -->
        <div
          class="inline-flex items-center gap-2 sm:gap-3 text-sm font-medium text-primary"
        >
          <Icon
            :name="hero.availability.icon"
            aria-hidden="true"
            class="size-5 sm:size-6 shrink-0"
          />

          <span>
            {{ hero.availability.text }}
          </span>
        </div>
      </div>
    </div>

    <!-- Separator -->
    <div aria-hidden="true" class="w-full border-b border-border" />
  </section>
</template>
