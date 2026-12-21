<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const featured = computed(() => content.value.services.featured);

const countries = computed(() => content.value.home.eaeu.countries);
</script>

<template>
  <section id="featured" class="scroll-mt-28">
    <div
      class="relative isolate grid grid-cols-1 items-center overflow-hidden rounded-outer bg-secondary px-5 py-9 section-gap sm:p-10 lg:grid-cols-2 lg:p-12"
    >
      <!-- Left content -->
      <div class="flex flex-col items-start content-gap">
        <!-- Section heading -->
        <div class="flex flex-col gap-4 sm:gap-5">
          <SharedEyebrow :text="featured.eyebrow" variant="light" />

          <h2 class="text-white">
            {{ featured.title }}
          </h2>

          <p class="max-w-xl text-white/75">
            {{ featured.subtitle }}
          </p>
        </div>

        <!-- EAEU coverage -->
        <div class="flex w-full flex-col gap-3 border-t border-white/10 pt-5">
          <div class="flex flex-wrap items-center gap-2">
            <span
              v-for="country in countries"
              :key="country.code"
              :title="country.name"
              :aria-label="country.name"
              role="img"
              class="inline-flex"
            >
              <Icon
                :name="`flag:${country.code}-4x3`"
                class="h-5 w-7 rounded-sm shadow-sm shadow-black/20"
                aria-hidden="true"
              />
            </span>
          </div>

          <span class="text-sm font-medium text-white/75">
            {{ featured.coverage }}
          </span>
        </div>

        <!-- CTA -->
        <NuxtLink
          :to="localePath('/services/sgr')"
          class="button btn-secondary group"
        >
          {{ featured.btn }}

          <Icon
            name="tabler:arrow-up-right"
            class="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          />
        </NuxtLink>
      </div>

      <!-- Right content -->
      <div
        class="flex flex-col gap-4 rounded-inner border border-white/10 bg-white/5 p-5 sm:gap-5 sm:p-6 lg:p-8"
      >
        <h3 class="text-white">
          {{ featured.includesTitle }}
        </h3>

        <!-- Included services -->
        <ul class="flex flex-col divide-y divide-white/10">
          <li
            v-for="item in featured.items"
            :key="item.icon"
            class="flex items-start gap-3 py-4 first:pt-0 last:pb-0 sm:gap-4 sm:py-5"
          >
            <!-- Icon -->
            <div
              class="flex size-11 shadow-sm shadow-black/20 shrink-0 items-center justify-center rounded-xl bg-white/8 sm:size-12"
            >
              <Icon
                :name="item.icon"
                class="size-6 text-white/80"
                aria-hidden="true"
              />
            </div>

            <!-- Content -->
            <div class="flex flex-col gap-1">
              <h4 class="text-white">
                {{ item.title }}
              </h4>

              <p class="text-sm text-white/70">
                {{ item.description }}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
