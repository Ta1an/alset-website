<script setup lang="ts">
type ProcessStep = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

defineProps<{
  eyebrow: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  steps: ProcessStep[];
  note?: string;
}>();
</script>

<template>
  <section class="flex flex-col section-gap">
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

    <div
      class="relative grid grid-cols-1 card-gap sm:grid-cols-2 lg:grid-cols-5"
    >
      <!-- Connecting line -->
      <div
        class="pointer-events-none absolute left-[10%] right-[10%] top-7 hidden h-px bg-linear-to-r from-primary to-secondary lg:block"
      />
      <article
        v-for="(step, index) in steps"
        :key="step.id"
        class="relative flex items-start gap-3 sm:gap-4 lg:flex-col lg:items-stretch"
      >
        <!-- Step number -->
        <div
          class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border bg-white text-base font-semibold text-primary shadow-s lg:mx-auto"
        >
          {{ index + 1 }}
        </div>

        <!-- Card -->
        <div class="card grid grid-rows-[auto_auto_1fr] h-full gap-3 sm:gap-4">
          <div
            class="size-11 bg-bg-light shadow-s text-primary rounded-xl flex justify-center items-center"
          >
            <Icon :name="step.icon" class="size-6" />
          </div>

          <h4 class="text-base font-semibold leading-snug text-secondary">
            {{ step.title }}
          </h4>

          <p class="text-sm leading-relaxed text-text-muted">
            {{ step.description }}
          </p>
        </div>
      </article>
    </div>

    <!-- Process note -->
    <div
      v-if="note"
      class="flex items-start gap-3 sm:gap-4 border-t border-border pt-5 sm:pt-6"
    >
      <Icon
        name="tabler:info-circle"
        aria-hidden="true"
        class="size-6 shrink-0 text-primary"
      />

      <p class="max-w-4xl text-sm text-text-muted">
        {{ note }}
      </p>
    </div>
  </section>
</template>
