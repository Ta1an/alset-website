<script setup lang="ts">
const content = useContent();

const home = computed(() => content.value.home.process);
</script>

<template>
  <section class="flex flex-col section-gap">
    <!-- Section heading -->
    <div class="flex flex-col items-start gap-3 sm:gap-4">
      <SharedEyebrow :text="home.eyebrow" />

      <h2>
        {{ home.title }}
      </h2>

      <p class="max-w-2xl">
        {{ home.subtitle }}
      </p>
    </div>

    <!-- Timeline -->
    <div
      class="relative grid grid-cols-1 card-gap sm:grid-cols-2 lg:grid-cols-5"
    >
      <!-- Connecting line -->
      <div
        class="pointer-events-none absolute left-[10%] right-[10%] top-7 hidden h-px bg-linear-to-r from-primary to-secondary lg:block"
      />
      <article
        v-for="step in home.steps"
        :key="step.n"
        class="relative flex items-start gap-3 sm:gap-4 lg:flex-col lg:items-stretch"
      >
        <!-- Step number -->
        <div
          class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border bg-white text-base font-semibold text-primary shadow-s lg:mx-auto"
        >
          {{ step.n }}
        </div>

        <!-- Card -->
        <div class="card grid grid-rows-[auto_auto_1fr] h-full gap-3 sm:gap-4">
          <div class="size-11 bg-bg-light shadow-s text-primary rounded-xl flex justify-center items-center">
            <Icon :name="step.i" class="size-6" />
          </div>
          <h4 class="text-base font-semibold leading-snug text-secondary">
            {{ step.t }}
          </h4>

          <p class="text-sm leading-relaxed text-text-muted">
            {{ step.d }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
