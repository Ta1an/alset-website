<script setup lang="ts">
type HeroVisual = {
  icon: string;
  label: string;
  title: string;
  description: string;
};

defineProps<{
  serviceName: string;
  eyebrow: string;
  breadcrumbLabel: string;

  titleBefore: string;
  titleHighlight: string;
  titleAfter?: string;

  subtitle: string;
  btn: string;

  visual: HeroVisual;
}>();

const content = useContent();
const localePath = useLocalePath();
</script>

<template>
  <section
    class="top-section grid grid-cols-1 items-center lg:grid-cols-[1.2fr_0.8fr] section-gap"
  >
    <!-- Left content -->
    <div class="flex flex-col items-start content-gap">
      <SharedBreadcrumbs
        :items="[
          {
            label: content.nav.services,
            to: '/services',
          },
          {
            label: serviceName,
          },
        ]"
      />
      <div class="flex flex-col items-start gap-3 sm:gap-4">
        <SharedEyebrow :text="eyebrow" />

        <h1>
          {{ titleBefore }}

          <span class="text-primary">
            {{ titleHighlight }}
          </span>

          {{ titleAfter }}
        </h1>

        <p class="max-w-2xl">
          {{ subtitle }}
        </p>
      </div>

      <!-- CTA -->
      <NuxtLink :to="localePath('/contacts')" class="button btn-primary group">
        {{ btn }}

        <Icon
          name="tabler:arrow-up-right"
          class="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </NuxtLink>
    </div>

    <!-- Right visual -->
    <div
      class="relative isolate overflow-hidden rounded-outer flex flex-col items-center text-center content-gap p-6 sm:p-8 lg:p-10"
      style="background: var(--gradient)"
    >
      <!-- Background glow -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-white/10 blur-3xl"
      />

      <!-- Decorative visual -->
      <div
        aria-hidden="true"
        class="relative flex items-center justify-center size-44 sm:size-56 xl:size-64"
      >
        <!-- Outer ring -->
        <div class="absolute inset-0 rounded-full border border-white/10" />

        <!-- Middle ring -->
        <div class="absolute inset-[12%] rounded-full border border-white/15" />

        <!-- Inner ring -->
        <div
          class="absolute inset-[24%] rounded-full border border-white/20 bg-white/5"
        />

        <!-- Decorative dots -->
        <span
          class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 size-2 rounded-full bg-white/70"
        />

        <span
          class="absolute right-[12%] top-1/2 translate-x-1/2 -translate-y-1/2 size-1.5 rounded-full bg-white/50"
        />

        <!-- Service icon -->
        <Icon
          :name="visual.icon"
          class="relative size-20 sm:size-24 xl:size-28 text-white"
        />
      </div>

      <!-- Visual content -->
      <div class="relative flex flex-col gap-3">
        <span
          class="font-heading font-semibold text-white text-[clamp(2rem,4vw,3.5rem)]"
        >
          {{ visual.label }}
        </span>

        <h3 class="text-white">
          {{ visual.title }}
        </h3>
      </div>

      <div class="relative w-full border-t border-white/15 pt-4">
        <p class="text-sm text-white/70">
          {{ visual.description }}
        </p>
      </div>
    </div>
  </section>
</template>
