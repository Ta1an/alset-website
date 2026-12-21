<script setup lang="ts">
const content = useContent();

const approach = computed(() => content.value.about.approach);
</script>

<template>
  <section id="approach" class="scroll-mt-28">
    <div
      class="relative isolate grid grid-cols-1 items-start overflow-hidden rounded-outer bg-secondary section-gap p-6 sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:p-10 xl:p-14"
    >
      <!-- Left content -->
      <div class="flex min-w-0 flex-col items-start gap-4 sm:gap-6">
        <SharedEyebrow :text="approach.eyebrow" variant="light" />

        <h2 class="text-white">
          {{ approach.title }}

          <span class="mt-1 block text-white/65">
            {{ approach.titleHighlight }}
          </span>
        </h2>

        <p class="max-w-xl leading-relaxed text-white/75">
          {{ approach.subtitle }}
        </p>
      </div>

      <!-- Right content -->
      <ol
        class="flex min-w-0 list-none flex-col divide-y divide-white/15 border-y border-white/15"
      >
        <li
          v-for="(item, index) in approach.items"
          :key="item.id"
          class="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 py-5 sm:gap-5 sm:py-6"
        >
          <!-- Number -->
          <span
            aria-hidden="true"
            class="pt-1 font-heading text-xs font-medium tracking-widest text-white/60 sm:text-sm"
          >
            {{ String(Number(index) + 1).padStart(2, "0") }}
          </span>

          <!-- Principle -->
          <div class="flex min-w-0 flex-col gap-2 sm:gap-3">
            <!-- Heading -->
            <div class="flex items-start justify-between gap-4">
              <h3
                class="text-lg font-semibold leading-snug text-white sm:text-xl"
              >
                {{ item.title }}
              </h3>

              <Icon
                :name="item.icon"
                aria-hidden="true"
                class="size-5 shrink-0 text-white/65 sm:size-6"
              />
            </div>

            <!-- Description -->
            <p class="text-sm leading-relaxed text-white/75 sm:text-base">
              {{ item.description }}
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
