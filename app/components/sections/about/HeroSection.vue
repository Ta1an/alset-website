<script setup lang="ts">
type HeroImage = {
  src: string;
  alt: string;
};

type HeroPrinciple = {
  icon: string;
  title: string;
};

type AboutHero = {
  eyebrow: string;
  titleBefore: string;
  titleHighlight: string;
  paragraphs: string[];
  principles: HeroPrinciple[];
  image?: HeroImage;
};

const content = useContent();

const hero = computed<AboutHero>(() => content.value.about.hero);
const image = computed(() => hero.value.image);
</script>

<template>
  <section class="top-section flex flex-col section-gap">
    <!-- Main composition -->
    <div
      class="grid grid-cols-1 items-center section-gap lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"
    >
      <!-- Left content -->
      <div class="flex min-w-0 flex-col items-start content-gap">
        <!-- Heading -->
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
        <div v-if="image" class="flex max-w-2xl flex-col gap-4">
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
        v-if="image"
        class="relative aspect-4/3 overflow-hidden rounded-outer bg-bg-light"
      >
        <img
          :src="image.src"
          :alt="image.alt"
          class="absolute inset-0 size-full object-cover"
          fetchpriority="high"
          loading="eager"
        />
      </figure>

      <!-- Editorial description without image -->
      <div
        v-else
        class="flex min-w-0 flex-col gap-4 border-l border-border pl-4 sm:gap-5 sm:pl-6 lg:pl-8"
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
    <ul
      class="grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0"
    >
      <li
        v-for="item in hero.principles"
        :key="item.icon"
        class="flex min-w-0 items-center gap-3 py-4 sm:gap-4 sm:py-5 md:px-5 md:first:pl-0 md:last:pr-0 lg:px-8 lg:py-6"
      >
        <!-- Principle icon -->
        <div
          class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary sm:size-12 shadow-sm shadow-black/20"
        >
          <Icon :name="item.icon" class="size-5 sm:size-6" aria-hidden="true" />
        </div>

        <!-- Principle title -->
        <span
          class="font-heading text-sm font-medium leading-snug text-navy sm:text-base"
        >
          {{ item.title }}
        </span>
      </li>
    </ul>
  </section>
</template>
