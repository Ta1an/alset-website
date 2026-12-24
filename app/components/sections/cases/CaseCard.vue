<script setup lang="ts">
import { useAssetPath } from '~/composables/useAssetPath';

const assetPath = useAssetPath();
type CaseItem = {
  id: string;
  category: string;
  icon: string;

  title: string;
  country: string;
  countryCode: string;

  form: string;
  service: string;
  description: string;

  image?: {
    src: string;
    alt: string;
  };
};

defineProps<{
  item: CaseItem;
}>();
</script>
<template>
  <article
    class="card grid gap-3 overflow-hidden p-0 row-span-5 grid-rows-subgrid"
  >
    <!-- Product image -->
    <div class="relative h-52 overflow-hidden bg-light sm:h-60">
      <img
        v-if="item.image"
        :src="assetPath(item.image.src)"
        :alt="item.image.alt"
        class="size-full object-contain"
        loading="lazy"
        decoding="async"
      />

      <!-- Fallback visual -->
      <div
        v-else
        aria-hidden="true"
        class="absolute inset-0 flex items-center justify-center bg-primary/5"
      >
        <div class="absolute size-48 rounded-full border border-primary/10" />

        <div class="absolute size-36 rounded-full border border-primary/10" />

        <Icon :name="item.icon" class="relative size-16 text-primary/50" />
      </div>

      <!-- Country label -->
      <div
        class="absolute left-4 top-4 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-lg bg-light px-3 py-2 text-xs font-medium text-secondary shadow-sm"
      >
        <Icon
          :name="`flag:${item.countryCode}-4x3`"
          aria-hidden="true"
          class="h-4 w-5 shrink-0 rounded-sm"
        />

        <span>{{ item.country }}</span>
      </div>
    </div>

    <!-- Card content -->
    <div class="grid gap-3 p-5 row-span-4 grid-rows-subgrid">
      <!-- Service -->
      <span
        class="text-xs font-medium uppercase tracking-wider text-primary"
      >
        {{ item.service }}
      </span>

      <!-- Heading -->
      <h3>
        {{ item.title }}
      </h3>

      <!-- Description -->
      <p class="text-base">
        {{ item.description }}
      </p>

      <!-- Product form -->
      <div class="flex items-center gap-2 border-t border-border pt-4">
        <Icon
          :name="item.icon"
          aria-hidden="true"
          class="size-5 shrink-0 text-primary"
        />

        <span class="text-sm font-medium text-muted">
          {{ item.form }}
        </span>
      </div>
    </div>
  </article>
</template>
