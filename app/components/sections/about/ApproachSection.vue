<script setup lang="ts">
const content = useContent();

const approach = computed(() => content.value.about.approach);
</script>

<template>
  <section>
    <div
      class="relative isolate overflow-hidden rounded-outer bg-secondary grid grid-cols-1 items-start lg:grid-cols-2 section-gap p-6 sm:p-8 lg:p-12 xl:p-16"
    >
      <!-- Left content -->
      <div class="relative flex min-w-0 flex-col items-start content-gap">
        <div class="flex flex-col items-start gap-3 sm:gap-4">
          <SharedEyebrow :text="approach.eyebrow" variant="light" />

          <h2 class="text-white">
            {{ approach.title }}

            <span class="block text-white/60">
              {{ approach.titleHighlight }}
            </span>
          </h2>

          <p class="max-w-xl text-white/75">
            {{ approach.subtitle }}
          </p>
        </div>
      </div>

      <!-- Right content -->
      <ol
        class="relative flex min-w-0 flex-col divide-y divide-white/15 border-y border-white/15"
      >
        <li
          v-for="(item, index) in approach.items"
          :key="item.id"
          class="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 sm:gap-6 py-5 sm:py-6 lg:py-8"
        >
          <!-- Number -->
          <span
            class="pt-1 text-sm font-semibold tracking-widest text-white/50"
          >
            {{ String(Number(index) + 1).padStart(2, "0") }}
          </span>

          <!-- Principle -->
          <div class="flex min-w-0 flex-col gap-3">
            <div class="flex items-start justify-between gap-4">
              <h3 class="text-white">
                {{ item.title }}
              </h3>

              <Icon
                :name="item.icon"
                aria-hidden="true"
                class="size-6 sm:size-7 shrink-0 text-white/70"
              />
            </div>

            <p class="text-white/70 leading-relaxed">
              {{ item.description }}
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
