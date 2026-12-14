<script setup lang="ts">
const content = useContent();

const how = computed(() => content.value.how);
</script>

<template>
  <section id="process">
    <!-- Section heading -->
    <div class="flex flex-col items-start gap-6">
      <SharedEyebrow :text="how.eyebrow" />

      <h2>
        {{ how.title }}
      </h2>

      <p class="max-w-2xl">
        {{ how.subtitle }}
      </p>
    </div>

    <!-- Timeline -->
    <div class="relative">
      <!-- Connecting line -->
      <div
        class="pointer-events-none absolute left-[10%] right-[10%] top-7 hidden h-px bg-linear-to-r from-primary to-secondary lg:block"
      />

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <article
          v-for="step in how.steps"
          :key="step.n"
          class="relative flex items-start gap-5 lg:flex-col lg:items-stretch"
        >
          <!-- Step number -->
          <div
            class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border bg-white text-base font-semibold text-primary shadow-s lg:mx-auto"
          >
            {{ step.n }}
          </div>

          <!-- Card -->
          <div class="card grid grid-rows-[auto_auto_1fr] h-full gap-4">
            <span class="text-sm font-semibold tracking-widest text-text-muted">
              {{ how.stepLabel }} {{ step.n }}
            </span>

            <h4 class="text-base font-semibold leading-snug text-secondary">
              {{ step.t }}
            </h4>

            <p class="text-sm leading-relaxed text-text-muted">
              {{ step.d }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
