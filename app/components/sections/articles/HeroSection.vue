<script setup lang="ts">
const content = useContent();

const hero = computed(() => content.value.articles.hero);
</script>

<template>
  <section class="top-section flex flex-col content-gap">
    <!-- Main composition -->
    <div
      class="grid grid-cols-1 items-end section-gap lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"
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
      <div class="min-w-0 lg:border-l lg:border-border lg:pl-8">
        <p class="max-w-xl leading-relaxed">
          {{ hero.subtitle }}
        </p>
      </div>
    </div>

    <!-- Separator -->
    <div aria-hidden="true" class="w-full border-b border-border" />
  </section>
</template>
