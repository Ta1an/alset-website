<script setup lang="ts">
type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

withDefaults(
  defineProps<{
    eyebrow: string;
    title: string;
    titleHighlight?: string;
    subtitle?: string;
    items: FaqItem[];
    openFirst?: boolean;
  }>(),
  {
    openFirst: true,
  },
);
</script>

<template>
  <section
    class="grid grid-cols-1 items-start lg:grid-cols-[0.85fr_1.15fr] section-gap"
  >
    <!-- Left content -->
    <div class="flex flex-col items-start gap-3 sm:gap-4">
      <SharedEyebrow :text="eyebrow" />

      <h2>
        {{ title }}

        <span v-if="titleHighlight" class="text-primary">
          {{ titleHighlight }}
        </span>
      </h2>

      <p v-if="subtitle" class="max-w-xl">
        {{ subtitle }}
      </p>
    </div>

    <!-- FAQ list -->
    <div class="flex flex-col gap-3 sm:gap-4">
      <details
        v-for="(item, index) in items"
        :key="item.id"
        :open="openFirst && index === 0"
        class="group overflow-hidden rounded-2xl border border-border bg-surface shadow-m transition-colors duration-300 open:border-primary/40"
      >
        <!-- Question -->
        <summary
          class="flex cursor-pointer list-none items-center gap-3 sm:gap-4 p-4 sm:p-5 lg:p-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden"
        >
          <!-- Number -->
          <span
            class="shrink-0 text-xs sm:text-sm font-semibold tracking-widest text-text-muted"
          >
            {{ String(index + 1).padStart(2, "0") }}
          </span>

          <!-- Question text -->
          <span class="flex-1 font-heading font-semibold text-base sm:text-lg">
            {{ item.question }}
          </span>

          <!-- Toggle icon -->
          <span
            aria-hidden="true"
            class="relative flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-open:bg-primary group-open:text-white"
          >
            <Icon
              name="tabler:plus"
              class="absolute size-5 group-open:opacity-0"
            />

            <Icon
              name="tabler:minus"
              class="absolute size-5 opacity-0 group-open:opacity-100"
            />
          </span>
        </summary>

        <!-- Answer -->
        <div class="px-4 sm:px-5 lg:px-6 pb-4 sm:pb-5 lg:pb-6">
          <div class="border-t border-border pt-4">
            <p class="leading-relaxed">
              {{ item.answer }}
            </p>
          </div>
        </div>
      </details>
    </div>
  </section>
</template>
