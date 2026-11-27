<script setup lang="ts">
const content = useContent();

const how = computed(() => content.value.how);
</script>

<template>
  <section id="process" class="flex flex-col gap-12">
    <!-- Section heading -->
    <div class="flex flex-col items-start">
      <SharedEyebrow :text="how.eyebrow" />

      <h2 class="mb-6">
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
        class="pointer-events-none absolute left-[10%] right-[10%] top-7 hidden h-px bg-linear-to-r from-primary to-accent lg:block"
      />

      <div
        class="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5"
      >
        <article
          v-for="step in how.steps"
          :key="step.n"
          class="group relative flex items-start gap-5 lg:flex-col lg:items-stretch"
        >
          <!-- Step number -->
          <div
            class="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border bg-white text-base font-semibold text-primary shadow-s transition-all duration-300 group-hover:border-accent group-hover:bg-accent-light lg:mx-auto"
          >
            {{ step.n }}
          </div>

          <!-- Card -->
          <div
            class="card flex h-full flex-col transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-m"
          >
            <span class="text-sm font-semibold tracking-widest text-text-muted">
              {{ how.stepLabel }} {{ step.n }}
            </span>

            <h4 class="mt-4 text-base font-semibold leading-snug text-navy">
              {{ step.t }}
            </h4>

            <p class="mt-4 text-sm leading-relaxed text-text-muted">
              {{ step.d }}
            </p>

            <div
              class="mt-6 h-0.5 w-8 rounded-full bg-border transition-all duration-500 group-hover:w-full group-hover:bg-accent"
            />
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
