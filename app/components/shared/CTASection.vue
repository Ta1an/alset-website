<script setup lang="ts">
interface Props {
  title: string;
  description: string;
  buttonText: string;
  to?: string;
}

const props = withDefaults(defineProps<Props>(), {
  to: "/contacts",
});

const localePath = useLocalePath();
</script>

<template>
  <section>
    <div
      class="relative isolate flex flex-col items-start justify-between gap-8 overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-secondary to-primary p-7 shadow-m sm:p-10 md:flex-row md:items-center md:p-12 lg:p-14"
    >
      <!-- Background decorations -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-20 -top-28 -z-10 h-96 w-96 rounded-full border border-white/8"
      />

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-8 -top-16 -z-10 h-72 w-72 rounded-full border border-white/6"
      />

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-80 w-80 rounded-full bg-[#C99543]/15 blur-3xl"
      />

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -left-20 -top-20 -z-10 h-64 w-64 rounded-full bg-[#5B8FC5]/15 blur-3xl"
      />

      <!-- Content -->
      <div class="max-w-2xl">
        <h2 class="mb-4 text-white">
          {{ title }}
        </h2>

        <p class="max-w-xl text-text-light-muted">
          {{ description }}
        </p>
      </div>

      <!-- CTA Button -->
      <NuxtLink :to="localePath(to)" class="button btn-accent">
        {{ buttonText }}

        <Icon name="tabler:arrow-up-right" class="h-5 w-5" />
      </NuxtLink>
    </div>
  </section>
</template>
