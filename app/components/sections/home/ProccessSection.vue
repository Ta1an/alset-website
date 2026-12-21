<script setup lang="ts">
const content = useContent();

const home = computed(() => content.value.home.process);
</script>

<template>
  <section id="process" class="flex flex-col section-gap scroll-mt-24">
    <!-- Section heading -->
    <div class="flex flex-col items-start gap-4 sm:gap-5">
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
      class="relative grid grid-cols-1 card-gap md:grid-cols-2 xl:grid-cols-5"
    >
      <!-- Connecting line -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute left-[10%] right-[10%] top-7 hidden h-px bg-linear-to-r from-primary to-secondary xl:block"
      />

      <!-- Steps -->
      <article
        v-for="step in home.steps"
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
            step.featured
              ? 'bg-secondary text-white'
              : 'bg-bg-light text-primary'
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
          <div
            class="size-11 shrink-0 rounded-xl flex justify-center items-center shadow-sm shadow-black/20"
            :class="
              step.featured
                ? 'bg-white/10 text-white'
                : 'bg-bg-light text-primary'
            "
          >
            <Icon :name="step.i" class="size-6" />
          </div>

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
