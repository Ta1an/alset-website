<script setup lang="ts">
type ProcessStep = {
  id: string;
  icon: string;
  title: string;
  description: string;
  featured?: boolean;
};

const props = defineProps<{
  eyebrow: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  steps: ProcessStep[];
  note?: string;
}>();

const horizontalTimeline = computed(
  () => props.steps.length >= 2 && props.steps.length <= 5,
);
</script>

<template>
  <section id="process" class="flex flex-col section-gap scroll-mt-28">
    <!-- Section heading -->
    <div class="flex max-w-4xl flex-col items-start gap-3 sm:gap-4">
      <SharedEyebrow :text="eyebrow" />

      <h2>
        {{ title }}

        <span v-if="titleHighlight" class="text-primary">
          {{ titleHighlight }}
        </span>
      </h2>

      <p v-if="subtitle" class="max-w-3xl">
        {{ subtitle }}
      </p>
    </div>

    <!-- Timeline -->
    <ol
      class="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2"
      :class="{
        'xl:grid-cols-[repeat(var(--step-count),minmax(0,1fr))] xl:gap-0':
          horizontalTimeline,
        'xl:grid-cols-3': !horizontalTimeline && steps.length > 5,
      }"
      :style="{
        '--step-count': steps.length,
      }"
    >
      <li
        v-for="(step, index) in steps"
        :key="step.id"
        class="relative flex min-w-0 items-start gap-3 sm:gap-4"
        :class="[
          horizontalTimeline ? 'xl:flex-col xl:items-stretch xl:px-2' : '',
          {
            'md:col-span-2 xl:col-span-1':
              steps.length % 2 !== 0 &&
              index === steps.length - 1 &&
              horizontalTimeline,

            'md:col-span-2': steps.length === 1,
          },
        ]"
      >
        <!-- Connecting line -->
        <div
          v-if="horizontalTimeline && index < steps.length - 1"
          aria-hidden="true"
          class="pointer-events-none absolute left-1/2 top-6 hidden h-px w-full bg-border xl:block"
        />

        <!-- Step number -->
        <div
          class="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border text-sm font-medium tabular-nums"
          :class="[
            step.featured
              ? 'border-secondary bg-secondary text-white'
              : 'border-border bg-bg text-primary',

            {
              'xl:mx-auto': horizontalTimeline,
            },
          ]"
        >
          {{ String(index + 1).padStart(2, "0") }}
        </div>

        <!-- Step card -->
        <article
          class="relative flex min-w-0 flex-1 flex-col gap-3 sm:gap-4"
          :class="
            step.featured ? 'rounded-outer bg-secondary p-5 shadow-m' : 'card'
          "
        >
          <!-- Icon -->
          <div
            class="flex size-11 shrink-0 items-center justify-center rounded-xl"
            :class="
              step.featured
                ? 'bg-white/10 text-white'
                : 'bg-primary/8 text-primary'
            "
          >
            <Icon :name="step.icon" class="size-6" aria-hidden="true" />
          </div>

          <!-- Content -->
          <div class="flex flex-col gap-2">
            <h3
              class="text-base font-semibold leading-snug"
              :class="step.featured ? 'text-white' : 'text-navy'"
            >
              {{ step.title }}
            </h3>

            <p
              class="text-sm leading-relaxed"
              :class="step.featured ? 'text-white/75' : 'text-text-muted'"
            >
              {{ step.description }}
            </p>
          </div>
        </article>
      </li>
    </ol>

    <!-- Process note -->
    <div
      v-if="note"
      class="flex items-start gap-3 border-t border-border pt-5 sm:gap-4 sm:pt-6"
    >
      <Icon
        name="tabler:info-circle"
        aria-hidden="true"
        class="mt-0.5 size-5 shrink-0 text-primary"
      />

      <p class="max-w-4xl text-sm leading-relaxed text-text-muted">
        {{ note }}
      </p>
    </div>
  </section>
</template>
