<script setup lang="ts">
import { motion, useReducedMotion } from "motion-v";

type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

const props = withDefaults(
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

const uid = useId();
const reducedMotion = useReducedMotion();

// Opened questions
const openedItems = ref<string[]>(
  props.openFirst ? props.items.slice(0, 1).map((item) => item.id) : [],
);

const isOpen = (id: string) => {
  return openedItems.value.includes(id);
};

const toggleItem = (id: string) => {
  if (isOpen(id)) {
    openedItems.value = openedItems.value.filter((item) => item !== id);
  } else {
    openedItems.value = [...openedItems.value, id];
  }
};
</script>

<template>
  <section
    class="grid grid-cols-1 items-start lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] section-gap"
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
    <div class="flex flex-col card-gap">
      <button
        v-for="(item, index) in items"
        :key="item.id"
        class="overflow-hidden cursor-pointer card p-0 border-2 transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        :class="
          isOpen(item.id)
            ? 'border-primary/40'
            : 'border-transparent hover:border-primary/30'
        "
      >
        <article
          :id="`${uid}-question-${item.id}`"
          :aria-expanded="isOpen(item.id)"
          :aria-controls="`${uid}-answer-${item.id}`"
          class="flex w-full items-center justify-between p-4 text-left sm:gap-4 sm:p-5"
          @click="toggleItem(item.id)"
        >
          <span class="flex items-center gap-3">
            <span
              aria-hidden="true"
              class="shrink-0 text-xs font-medium tracking-widest text-text-muted sm:text-sm"
            >
              {{ String(index + 1).padStart(2, "0") }}
            </span>
            <!-- Question text -->
            <h4>
              {{ item.question }}
            </h4>
          </span>

          <!-- Animated toggle icon -->
          <span
            aria-hidden="true"
            class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary sm:size-9 shadow-sm shadow-black/20 transition duration-300"
            :class="isOpen(item.id) ? 'rotate-180' : ''"
          >
            <Icon name="tabler:chevron-down" class="size-5" />
          </span>
        </article>

        <!-- Animated answer -->
        <motion.div
          :id="`${uid}-answer-${item.id}`"
          :aria-labelledby="`${uid}-question-${item.id}`"
          :aria-hidden="!isOpen(item.id)"
          :inert="!isOpen(item.id)"
          class="overflow-hidden"
          :initial="false"
          :animate="{
            height: isOpen(item.id) ? 'auto' : 0,
            opacity: isOpen(item.id) ? 1 : 0,
          }"
          :transition="{
            height: {
              duration: reducedMotion ? 0 : 0.35,
              ease: [0.25, 0.1, 0.25, 1],
            },
            opacity: {
              duration: reducedMotion ? 0 : 0.2,
              ease: 'easeInOut',
            },
          }"
        >
          <div class="px-5 pb-6">
            <div class="border-t border-border pt-4">
              <p class="text-base text-left">
                {{ item.answer }}
              </p>
            </div>
          </div>
        </motion.div>
      </button>
    </div>
  </section>
</template>
