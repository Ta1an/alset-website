<script setup lang="ts">
interface Props {
  title: string;
  subtitle: string;
  btn: string;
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
      class="relative isolate flex flex-col items-start justify-between gap-8 overflow-hidden rounded-outer bg-linear-to-br from-secondary to-primary p-7 shadow-m sm:p-10 md:flex-row md:items-center md:p-12 lg:p-14"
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
      <div class="max-w-2xl flex flex-col gap-6">
        <h2 class="text-white">
          {{ title }}
        </h2>

        <p class="max-w-xl text-text-light-muted">
          {{ subtitle }}
        </p>
      </div>

      <!-- CTA Button -->
      <NuxtLink :to="localePath(to)" class="button btn-secondary group">
        {{ btn }}

        <Icon
          name="tabler:arrow-up-right"
          class="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </NuxtLink>
    </div>
  </section>
</template>
