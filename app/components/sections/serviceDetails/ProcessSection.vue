<script setup lang="ts">
type ProcessStep = {
  id: string;
  icon: string;
  title: string;
  description: string;
  featured?: boolean;
};

const props = defineProps<{
  eyebrow: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  steps: ProcessStep[];
  note?: string;
}>();

</script>

<template>
  <section id="process" class="flex flex-col gap-section scroll-mt-28">
    <!-- Section heading -->
    <div class="flex max-w-4xl flex-col items-start gap-4 sm:gap-5">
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
        v-for="(step, index) in steps"
        :key="step.id"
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
          {{ index + 1 }}
        </div>

        <!-- Card -->
        <div
          class="flex min-w-0 flex-1 flex-col gap-1 sm:gap-2 card"
          :class="step.featured ? 'bg-secondary' : ''"
        >
          <!-- Icon -->
          <SharedIconBox
            :name="step.icon"
            size="h4"
            :variant="step.featured ? 'primary' : 'light'"
          />

          <!-- Content -->
          <h4 :class="step.featured ? 'text-white' : 'text-secondary'">
            {{ step.title }}
          </h4>

          <p
            class="text-sm"
            :class="step.featured ? 'text-white/80' : 'text-muted'"
          >
            {{ step.description }}
          </p>
        </div>
      </article>
    </div

    <!-- Process note -->
    <div
      v-if="note"
      class="flex items-start gap-3 border-t border-border pt-5 sm:gap-4 sm:pt-6"
    >
      <Icon
        name="tabler:info-circle"
        aria-hidden="true"
        class="mt-0.5 size-5 shrink-0 text-primary"
      />

      <p class="max-w-4xl text-sm leading-relaxed text-muted">
        {{ note }}
      </p>
    </div>
  </section>
</template>
