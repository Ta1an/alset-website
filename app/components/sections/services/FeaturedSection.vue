<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const featured = computed(() => content.value.services.featured);
</script>

<template>
  <section id="featured" class="scroll-mt-28">
    <div
      class="relative isolate overflow-hidden rounded-outer bg-secondary p-6 sm:p-8 lg:p-12 grid items-center lg:grid-cols-2 section-gap"
    >
      <!-- Left content -->
      <div class="relative flex flex-col items-start content-gap">
        <div class="flex flex-col items-start gap-3 sm:gap-4">
          <!-- Eyebrow -->
          <SharedEyebrow :text="featured.eyebrow" variant="light" />

          <h2 class="text-white">
            {{ featured.title }}
          </h2>

          <p class="max-w-xl text-white/70">
            {{ featured.subtitle }}
          </p>
        </div>

        <!-- CTA -->
        <NuxtLink
          :to="localePath('/services/sgr')"
          class="button btn-secondary group"
        >
          {{ featured.btn }}

          <Icon
            name="tabler:arrow-up-right"
            class="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </NuxtLink>
      </div>

      <!-- Right content -->
      <div
        class="relative flex flex-col gap-3 sm:gap-4 rounded-inner border border-white/10 bg-white/5 p-5 sm:p-6 lg:p-8"
      >
        <h3 class="text-white">
          {{ featured.includesTitle }}
        </h3>

        <div class="flex flex-col divide-y divide-white/10">
          <div
            v-for="item in featured.items"
            :key="item.icon"
            class="flex items-start gap-3 sm:gap-4 py-4 first:pt-0 last:pb-0"
          >
            <!-- Icon -->
            <div
              class="flex size-11 sm:size-12 shrink-0 items-center justify-center rounded-xl bg-white/10"
            >
              <Icon :name="item.icon" class="size-6 text-white/90" />
            </div>

            <!-- Text -->
            <div class="flex flex-col gap-1">
              <h4 class="text-white">
                {{ item.title }}
              </h4>

              <p class="text-sm text-white/60">
                {{ item.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
