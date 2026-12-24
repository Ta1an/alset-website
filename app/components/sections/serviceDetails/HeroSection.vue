<script setup lang="ts">
import { useAssetPath } from "~/composables/useAssetPath";

type HeroVisual = {
  icon: string;
  label: string;
  title: string;
  description: string;

  countries?: string[];

  image?: {
    src: string;
    alt: string;
  };
};

defineProps<{
  serviceName: string;
  eyebrow: string;
  breadcrumbLabel: string;

  titleBefore: string;
  titleHighlight: string;
  titleAfter?: string;

  subtitle: string;
  btn: string;

  visual: HeroVisual;
}>();

const content = useContent();
const localePath = useLocalePath();
const assetPath = useAssetPath();
</script>

<template>
  <section
    class="top-section grid grid-cols-1 items-center lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-section"
  >
    <!-- Left content -->
    <div class="flex flex-col items-start gap-content">
      <!-- Breadcrumbs -->
      <SharedBreadcrumbs
        :items="[
          {
            label: content.nav.services,
            to: '/services',
          },
          {
            label: serviceName,
          },
        ]"
      />
      <!-- Heading -->
      <div class="flex flex-col items-start gap-4 sm:gap-5">
        <SharedEyebrow :text="eyebrow" />

        <h1>
          {{ titleBefore }}

          <span class="text-primary">
            {{ titleHighlight }}
          </span>

          {{ titleAfter }}
        </h1>

        <p class="max-w-2xl">
          {{ subtitle }}
        </p>
      </div>

      <!-- CTA -->
      <NuxtLink :to="localePath('/contacts')" class="button btn-primary group">
        {{ btn }}

        <Icon
          name="tabler:arrow-up-right"
          class="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </NuxtLink>
    </div>

    <!-- Right visual -->
    <div
      class="relative flex flex-col overflow-hidden rounded-outer bg-secondary shadow-md"
    >
      <!-- Service image -->
      <div v-if="visual.image" class="relative aspect-3/2 overflow-hidden">
        <img
          :src="assetPath(visual.image.src)"
          :alt="visual.image.alt"
          class="absolute inset-0 h-full w-full object-cover"
          fetchpriority="high"
          loading="eager"
        />
      </div>

      <!-- Fallback visual -->
      <div
        v-else
        aria-hidden="true"
        class="relative flex aspect-3/2 items-center justify-center overflow-hidden"
        style="background: var(--gradient)"
      >
        <!-- Background glow -->
        <div
          class="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-white/10 blur-3xl"
        />

        <!-- Decorative rings -->
        <div
          class="relative flex size-40 items-center justify-center sm:size-48"
        >
          <div class="absolute inset-0 rounded-full border border-white/10" />

          <div
            class="absolute inset-[12%] rounded-full border border-white/15"
          />

          <div
            class="absolute inset-[24%] rounded-full border border-white/20 bg-white/5"
          />

          <Icon
            :name="visual.icon"
            class="relative size-16 text-white sm:size-20"
          />
        </div>
      </div>

      <!-- Visual information -->
      <div class="relative flex flex-col gap-4 p-5 sm:gap-5 sm:p-7">
        <!-- Label and title -->
        <div class="flex items-center gap-4 sm:gap-5">
          <h3 class="text-white">
            {{ visual.label }}
          </h3>

          <div class="w-px self-stretch bg-white/15" />

          <p class="font-heading font-medium text-white text-base">
            {{ visual.title }}
          </p>
        </div>

        <!-- Additional information -->
        <div
          class="flex flex-col items-start gap-3 border-t border-white/15 pt-4"
        >
          <!-- Optional country flags -->
          <div
            v-if="visual.countries?.length"
            class="flex flex-wrap items-center gap-2"
            aria-hidden="true"
          >
            <Icon
              v-for="country in visual.countries"
              :key="country"
              :name="`flag:${country}-4x3`"
              class="h-5 w-7 rounded-sm"
            />
          </div>

          <p class="text-sm leading-relaxed text-white/75">
            {{ visual.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
