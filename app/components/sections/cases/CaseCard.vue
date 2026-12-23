<script setup lang="ts">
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

  featured?: boolean;

  image?: {
    src: string;
    alt: string;
  };
};

defineProps<{
  item: CaseItem;
  featured?: boolean;
}>();
</script>

<template>
  <article
    class="flex min-w-0 flex-col overflow-hidden rounded-outer border border-border bg-white"
  >
    <!-- Product image -->
    <div class="relative isolate h-52 overflow-hidden bg-bg-light sm:h-60">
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
        <div class="absolute size-48 rounded-full border border-primary/10" />

        <div class="absolute size-36 rounded-full border border-primary/10" />

        <Icon :name="item.icon" class="relative size-16 text-primary/50" />
      </div>

      <!-- Country label -->
      <div
        class="absolute left-4 top-4 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-lg bg-white/95 px-3 py-2 text-xs font-medium text-navy shadow-s"
      >
        <Icon
          :name="`flag:${item.countryCode}-4x3`"
          aria-hidden="true"
          class="h-4 w-5 shrink-0 rounded-sm"
        />

        <span>
          {{ item.country }}
        </span>
      </div>
    </div>

    <!-- Card content -->
    <div
      class="flex min-w-0 flex-1 flex-col gap-4 p-5 sm:p-6"
      :class="{ 'lg:p-8': featured }"
    >
      <!-- Service -->
      <span class="text-xs font-medium uppercase tracking-wider text-primary">
        {{ item.service }}
      </span>

      <!-- Heading and description -->
      <div class="flex flex-col gap-3">
        <h3 class="leading-snug text-navy" :class="{ 'lg:text-2xl': featured }">
          {{ item.title }}
        </h3>

        <p
          class="max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base"
        >
          {{ item.description }}
        </p>
      </div>

      <!-- Product form -->
      <div class="mt-auto flex items-center gap-2 border-t border-border pt-4">
        <Icon
          :name="item.icon"
          aria-hidden="true"
          class="size-5 shrink-0 text-primary"
        />

        <span class="text-sm font-medium text-text-muted">
          {{ item.form }}
        </span>
      </div>
    </div>
  </article>
</template>
