<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const hero = computed(() => content.value.about.hero);
</script>

<template>
  <section class="top-section flex flex-col section-gap">
    <SharedBreadcrumbs :items="[{ label: content.nav.about }]" />

    <!-- Main composition -->
    <div
      class="grid grid-cols-1 items-center section-gap"
      :class="
        hero.image
          ? 'lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]'
          : 'lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]'
      "
    >
      <!-- Left content -->
      <div class="flex min-w-0 flex-col items-start content-gap">
        <div class="flex flex-col items-start gap-3 sm:gap-4">
          <SharedEyebrow :text="hero.eyebrow" />

          <h1>
            {{ hero.titleBefore }}

            <span class="text-primary">
              {{ hero.titleHighlight }}
            </span>
          </h1>
        </div>

        <!-- Description when image exists -->
        <div v-if="hero.image" class="flex max-w-2xl flex-col gap-4">
          <p
            v-for="(paragraph, index) in hero.paragraphs"
            :key="index"
            class="leading-relaxed"
          >
            {{ paragraph }}
          </p>
        </div>
      </div>

      <!-- Company image -->
      <figure
        v-if="hero.image"
        class="relative aspect-4/5 overflow-hidden rounded-3xl bg-bg-light shadow-m"
      >
        <img
          :src="hero.image.src"
          :alt="hero.image.alt"
          class="size-full object-cover"
          fetchpriority="high"
        />
      </figure>

      <!-- Editorial description without image -->
      <div
        v-else
        class="flex min-w-0 flex-col gap-4 sm:gap-5 border-l-2 border-primary/30 pl-5 sm:pl-6"
      >
        <p
          v-for="(paragraph, index) in hero.paragraphs"
          :key="index"
          class="leading-relaxed"
        >
          {{ paragraph }}
        </p>
      </div>
    </div>

    <!-- Company principles -->
    <div
      class="grid grid-cols-1 md:grid-cols-3 border-y border-border divide-y md:divide-y-0 md:divide-x divide-border"
    >
      <div
        v-for="item in hero.principles"
        :key="item.icon"
        class="flex items-center gap-3 sm:gap-4 py-4 sm:py-5 lg:py-6 md:px-5 lg:px-8"
      >
        <div
          class="flex size-11 sm:size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
        >
          <Icon :name="item.icon" class="size-6" aria-hidden="true" />
        </div>

        <span class="font-heading font-semibold">
          {{ item.title }}
        </span>
      </div>
    </div>
  </section>
</template>
