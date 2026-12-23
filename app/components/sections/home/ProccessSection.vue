<script setup lang="ts">
const content = useContent();

const process = computed(() => content.value.home.process);
</script>

<template>
  <section id="process" class="flex flex-col gap-section scroll-mt-24">
    <!-- Section heading -->
    <div class="flex flex-col items-start gap-4 sm:gap-5">
      <SharedEyebrow :text="process.eyebrow" />

      <h2>
        {{ process.title }}
      </h2>

      <p class="max-w-2xl">
        {{ process.subtitle }}
      </p>
    </div>

    <!-- Timeline -->
    <div
      class="relative grid grid-cols-1 gap-card md:grid-cols-2 xl:grid-cols-5"
    >
      <!-- Connecting line -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute left-[10%] right-[10%] top-7 hidden h-px bg-primary xl:block"
      />

      <!-- Steps -->
      <article
        v-for="step in process.steps"
        :key="step.n"
        class="relative flex min-w-0 items-start gap-3 sm:gap-4 xl:flex-col xl:items-stretch"
        :class="{
          'md:col-span-2 xl:col-span-1': step.featured,
        }"
      >
        <!-- Step number -->
        <div
          class="relative z-10 text-xl shadow-md shadow-black/20 flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-semibold xl:mx-auto"
          :class="
            step.featured ? 'bg-secondary text-white' : 'bg-light text-primary'
          "
        >
          {{ step.n }}
        </div>

        <!-- Card -->
        <div
          class="flex min-w-0 flex-1 flex-col gap-1 sm:gap-2 card"
          :class="step.featured ? 'bg-secondary' : ''"
        >
          <!-- Icon -->
          <SharedIconBox
            :name="step.i"
            size="h4"
            :variant="step.featured ? 'primary' : 'light'"
          />

          <!-- Content -->
          <h4 :class="step.featured ? 'text-white' : 'text-secondary'">
            {{ step.t }}
          </h4>

          <p
            class="text-sm"
            :class="step.featured ? 'text-white/80' : 'text-text-muted'"
          >
            {{ step.d }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
