<script setup lang="ts">
type ArticleItem = {
  id: string;
  category: string;
  icon: string;

  title: string;
  description: string;

  featured?: boolean;

  image?: {
    src: string;
    alt: string;
  };
};

defineProps<{
  item: ArticleItem;

  categoryLabel: string;

  featured?: boolean;
  featuredLabel?: string;
  demoLabel?: string;
}>();
</script>

<template>
  <article
    class="min-w-0 overflow-hidden rounded-outer border border-border bg-white"
    :class="
      featured
        ? 'grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]'
        : 'flex flex-col'
    "
  >
    <!-- Article image -->
    <div
      class="relative isolate overflow-hidden bg-bg-light"
      :class="
        featured ? 'aspect-video lg:aspect-auto lg:min-h-88' : 'aspect-video'
      "
    >
      <img
        v-if="item.image"
        :src="item.image.src"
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
    <div
      class="flex min-w-0 flex-1 flex-col gap-4 p-5 sm:p-6"
      :class="{
        'lg:justify-center lg:p-10 xl:p-12': featured,
      }"
    >
      <!-- Article metadata -->
      <div class="flex flex-wrap items-center gap-2 sm:gap-3">
        <span class="text-xs font-medium uppercase tracking-wider text-primary">
          {{ categoryLabel }}
        </span>

        <template v-if="featured && featuredLabel">
          <span aria-hidden="true" class="size-1 rounded-full bg-border" />

          <span class="text-xs text-text-muted">
            {{ featuredLabel }}
          </span>
        </template>
      </div>

      <!-- Heading -->
      <div class="flex flex-col gap-3">
        <h3
          class="leading-snug text-navy"
          :class="{
            'text-2xl sm:text-3xl': featured,
          }"
        >
          {{ item.title }}
        </h3>

        <p class="leading-relaxed text-text-muted">
          {{ item.description }}
        </p>
      </div>

      <!-- Temporary demo information -->
      <div
        v-if="demoLabel"
        class="flex items-center gap-2 border-t border-border pt-4"
        :class="{ 'mt-auto': !featured }"
      >
        <Icon
          name="tabler:article"
          aria-hidden="true"
          class="size-4 shrink-0 text-primary"
        />

        <span class="text-xs text-text-muted">
          {{ demoLabel }}
        </span>
      </div>
    </div>
  </article>
</template>
