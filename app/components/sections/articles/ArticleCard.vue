<script setup lang="ts">
import { useAssetPath } from "~/composables/useAssetPath";

const assetPath = useAssetPath();
type ArticleItem = {
  id: string;
  category: string;
  icon: string;

  title: string;
  description: string;

  image?: {
    src: string;
    alt: string;
  };
};

defineProps<{
  item: ArticleItem;

  categoryLabel: string;
}>();
</script>

<template>
  <article
    class="card grid gap-3 overflow-hidden p-0 row-span-4 grid-rows-subgrid"
  >
    <!-- Article image -->
    <div class="relative isolate overflow-hidden bg-bg-light aspect-video">
      <img
        v-if="item.image"
        :src="assetPath(item.image.src)"
        :alt="item.image.alt"
        class="absolute inset-0 size-full object-cover"
        loading="lazy"
        decoding="async"
      />

      <!-- Fallback visual -->
      <div
        v-else
        aria-hidden="true"
        class="absolute inset-0 flex items-center justify-center bg-primary/5"
      >
        <div class="absolute size-56 rounded-full border border-primary/10" />

        <div class="absolute size-44 rounded-full border border-primary/10" />

        <Icon
          :name="item.icon"
          class="relative size-16 text-primary/50 sm:size-20"
        />
      </div>
    </div>

    <!-- Article content -->
    <div class="grid grid-rows-subgrid row-span-3 p-5">
      <!-- Article metadata -->
      <span class="text-xs font-medium uppercase tracking-wider text-primary">
        {{ categoryLabel }}
      </span>
      <!-- Heading -->
      <h3>
        {{ item.title }}
      </h3>

      <p>
        {{ item.description }}
      </p>
    </div>
  </article>
</template>
