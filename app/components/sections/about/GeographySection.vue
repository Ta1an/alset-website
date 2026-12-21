<script setup lang="ts">
const content = useContent();

const geography = computed(() => content.value.about.geography);

const countries = computed(() => content.value.home.eaeu.countries);

const countriesCount = computed(() =>
  String(countries.value.length).padStart(2, "0"),
);
</script>

<template>
  <section id="geography" class="flex flex-col section-gap scroll-mt-28">
    <!-- Main composition -->
    <div
      class="grid grid-cols-1 items-center section-gap lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]"
    >
      <!-- Left content -->
      <div class="flex min-w-0 flex-col items-start gap-3 sm:gap-4">
        <SharedEyebrow :text="geography.eyebrow" />

        <h2>
          {{ geography.title }}

          <span class="block text-primary">
            {{ geography.titleHighlight }}
          </span>
        </h2>

        <p class="max-w-2xl leading-relaxed">
          {{ geography.subtitle }}
        </p>
      </div>

      <!-- Coverage -->
      <div
        class="relative isolate flex min-w-0 flex-col items-start gap-3 overflow-hidden rounded-outer border border-border bg-primary/5 p-6 sm:p-8 lg:p-10"
      >
        <!-- Decorative globe -->
        <Icon
          name="tabler:world"
          aria-hidden="true"
          class="pointer-events-none absolute -bottom-12 -right-12 -z-10 size-52 text-primary/5"
        />

        <span
          class="font-heading text-[clamp(3rem,6vw,5rem)] font-semibold leading-none tracking-tight text-primary tabular-nums"
        >
          {{ countriesCount }}
        </span>

        <div class="flex flex-col gap-1.5">
          <h3 class="text-xl font-semibold text-navy">
            {{ geography.coverage.label }}
          </h3>

          <p class="text-sm text-text-muted">
            {{ geography.coverage.description }}
          </p>
        </div>
      </div>
    </div>

    <!-- Countries -->
    <ul class="grid grid-cols-2 card-gap md:grid-cols-5">
      <li
        v-for="country in countries"
        :key="country.code"
        class="relative flex min-w-0 flex-col items-center justify-center gap-3 overflow-hidden rounded-outer border p-4 text-center sm:gap-4 sm:p-5 lg:p-6"
        :class="
          country.code === 'kz'
            ? 'col-span-2 border-secondary bg-secondary md:col-span-1'
            : 'border-border bg-white'
        "
      >
        <!-- Country flag -->
        <Icon
          :name="`flag:${country.code}-4x3`"
          aria-hidden="true"
          class="h-8 w-11 rounded-md sm:h-10 sm:w-14"
        />

        <!-- Country information -->
        <div class="flex flex-col gap-1.5">
          <span
            class="font-heading text-sm font-semibold sm:text-base"
            :class="country.code === 'kz' ? 'text-white' : 'text-navy'"
          >
            {{ country.name }}
          </span>

          <span
            v-if="country.code === 'kz'"
            class="text-xs leading-snug text-white/65"
          >
            {{ geography.registrationLabel }}
          </span>
        </div>
      </li>
    </ul>

    <!-- Regulatory note -->
    <div
      class="flex items-start gap-3 border-t border-border pt-5 sm:gap-4 sm:pt-6"
    >
      <Icon
        name="tabler:info-circle"
        aria-hidden="true"
        class="mt-0.5 size-5 shrink-0 text-primary"
      />

      <p class="max-w-4xl text-sm leading-relaxed text-text-muted">
        {{ geography.note }}
      </p>
    </div>
  </section>
</template>
