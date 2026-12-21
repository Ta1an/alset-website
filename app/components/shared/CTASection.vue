<script setup lang="ts">
interface Props {
  eyebrow?: string;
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
      class="relative isolate flex flex-col items-start justify-between content-gap overflow-hidden rounded-outer bg-linear-to-br from-secondary to-primary p-7 sm:p-10 md:p-12 lg:flex-row lg:items-center lg:p-14 shadow-lg shadow-black/20"
    >
      <!-- Background decorations -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-20 -top-28 -z-10 size-96 rounded-full border border-white/10"
      />

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-8 -top-16 -z-10 size-72 rounded-full border border-white/8"
      />

      <div
        aria-hidden="true"
        class="pointer-events-none absolute right-4 -top-4 -z-10 size-48 rounded-full border border-white/5"
      />

      <!-- Ambient glow -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-32 left-1/3 -z-10 size-80 rounded-full bg-accent/15 blur-3xl"
      />

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -left-20 -top-20 -z-10 size-64 rounded-full bg-white/10 blur-3xl"
      />

      <!-- Content -->
      <div class="flex max-w-2xl flex-col gap-4 sm:gap-5">
        <!-- Optional eyebrow -->
        <SharedEyebrow variant="light" v-if="props.eyebrow" :text="props.eyebrow" />

        <h2 class="text-white">
          {{ props.title }}
        </h2>

        <p class="max-w-xl text-text-light-muted">
          {{ props.subtitle }}
        </p>
      </div>

      <!-- CTA Button -->
      <NuxtLink
        :to="localePath(props.to)"
        class="button btn-secondary group shrink-0"
      >
        {{ props.btn }}

        <Icon
          name="tabler:arrow-up-right"
          class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </NuxtLink>
    </div>
  </section>
</template>
