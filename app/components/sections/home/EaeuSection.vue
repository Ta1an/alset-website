<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const eaeu = computed(() => content.value.home.eaeu);

const mainCountry = computed(() =>
  eaeu.value.countries.find(
    (country: { featured?: boolean }) => country.featured,
  ),
);

const otherCountries = computed(() =>
  eaeu.value.countries.filter(
    (country: { featured?: boolean }) => !country.featured,
  ),
);
</script>

<template>
  <section
    id="eaeu"
    class="grid lg:grid-cols-2 section-gap bg-surface shadow-lg shadow-black/20"
  >
    <!-- Left content -->
    <div class="flex flex-col content-gap">
      <!-- Section heading -->
      <div class="flex flex-col items-start gap-4 sm:gap-5">
        <SharedEyebrow :text="eaeu.eyebrow" />

        <h2>
          {{ eaeu.titleBefore }}
          <span class="text-primary">
            {{ eaeu.titleHighlight }}
          </span>
        </h2>

        <p class="max-w-xl">
          {{ eaeu.subtitle }}
        </p>
      </div>

      <!-- Statistics -->
      <div class="grid grid-cols-2 border-y border-border divide-x py-6">
        <div
          v-for="(stat, index) in eaeu.stats"
          :key="index"
          class="flex flex-col gap-2"
          :class="{
            'border-border pr-6': index === 0,
            'pl-6': index === 1,
          }"
        >
          <span
            class="font-heading text-[clamp(2.25rem,3vw,3.25rem)] font-semibold leading-none tracking-tight text-secondary"
          >
            {{ stat.n }}
          </span>

          <span class="text-sm text-text-muted">
            {{ stat.l }}
          </span>
        </div>
      </div>

      <!-- CTA -->
      <div>
        <NuxtLink
          :to="localePath('/contacts')"
          class="button btn-primary group"
        >
          {{ eaeu.button }}

          <Icon
            name="tabler:arrow-up-right"
            class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </NuxtLink>
      </div>
    </div>

    <!-- Right content -->
    <div class="flex flex-col">
      <!-- Main country -->
      <div
        v-if="mainCountry"
        class="relative overflow-hidden bg-secondary card"
      >
        <!-- Decorative rings -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full border border-white/10"
        />

        <div
          aria-hidden="true"
          class="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full border border-white/10"
        />

        <div class="relative flex flex-col gap-4">
          <div class="flex items-center justify-between">
            <!-- Country flag -->
            <Icon
              :name="`flag:${mainCountry.code}-4x3`"
              class="h-10 w-14 rounded-md"
              aria-hidden="true"
            />

            <div
              class="flex size-12 items-center justify-center rounded-xl bg-white/10 text-white shadow-md shadow-black/20"
            >
              <Icon name="tabler:shield-check" class="size-7" />
            </div>
          </div>

          <div class="flex flex-col gap-1">
            <h3 class="text-white">
              {{ mainCountry.name }}
            </h3>

            <span class="text-sm text-white/70">
              {{ eaeu.registrationLabel }}
            </span>
          </div>
        </div>
      </div>

      <!-- Connecting lines -->
      <div class="relative h-10" aria-hidden="true">
        <!-- Central line -->
        <div class="absolute left-1/2 top-0 h-5 w-px bg-border" />

        <!-- Horizontal line -->
        <div class="absolute left-1/4 right-1/4 top-5 h-px bg-border" />

        <!-- Left branch -->
        <div class="absolute left-1/4 top-5 bottom-0 w-px bg-border" />

        <!-- Right branch -->
        <div class="absolute right-1/4 top-5 bottom-0 w-px bg-border" />

        <!-- Central node -->
        <div
          class="absolute left-1/2 top-5 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
        />
      </div>

      <!-- EAEU countries -->
      <div class="grid grid-cols-2 card-gap">
        <article
          v-for="country in otherCountries"
          :key="country.code"
          class="card flex flex-col gap-3"
        >
          <div class="flex items-center justify-between">
            <Icon
              :name="`flag:${country.code}-4x3`"
              class="h-7 w-10 rounded-sm"
              aria-hidden="true"
            />

            <Icon
              name="tabler:circle-check"
              class="size-5 text-primary"
              aria-hidden="true"
            />
          </div>

          <div class="flex flex-col gap-1">
            <h4>
              {{ country.name }}
            </h4>

            <span class="text-xs sm:text-sm text-text-muted">
              {{ eaeu.coverageLabel }}
            </span>
          </div>
        </article>
      </div>
    </div>

    <!-- Additional information -->
    <div class="flex items-start gap-3 border-t border-border pt-4">
      <Icon name="tabler:info-circle" class="size-5 shrink-0 text-primary" />

      <p class="text-xs sm:text-sm text-text-muted leading-relaxed">
        {{ eaeu.note }}
      </p>
    </div>
  </section>
</template>
