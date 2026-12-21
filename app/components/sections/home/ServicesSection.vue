<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const home = computed(() => content.value.home.services);
</script>

<template>
  <section
    class="bg-surface shadow-lg shadow-black/20 shadow-m flex flex-col section-gap"
  >
    <!-- Section heading -->
    <div class="flex flex-col items-start gap-4 sm:gap-5">
      <SharedEyebrow :text="home.eyebrow" />

      <h2>
        {{ home.title }}
      </h2>

      <p class="max-w-2xl">
        {{ home.subtitle }}
      </p>
    </div>

    <!-- Services grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 card-gap">
      <div
        v-for="(sv, index) in home.services"
        :key="sv.id"
        class="flex flex-col gap-2 sm:gap-3"
        :class="sv.featured ? 'sm:col-span-2 bg-secondary card' : 'card'"
      >
        <!-- Card header -->
        <div class="flex items-center justify-between">
          <div
            class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-sm shadow-black/20"
            :class="
              sv.featured
                ? 'bg-white/10 text-white'
                : 'bg-bg-light  text-primary'
            "
          >
            <Icon :name="sv.icon" class="h-7 w-7" />
          </div>

          <span
            class="text-sm font-semibold tracking-widest"
            :class="sv.featured ? 'text-white/60' : 'text-text-muted'"
          >
            {{ String(Number(index) + 1).padStart(2, "0") }}
          </span>
        </div>

        <!-- Card content -->

        <h3 :class="{ 'text-white': sv.featured }">
          {{ sv.title }}
        </h3>

        <p
          :class="{ 'text-white/80': sv.featured }"
          :class-placeholder="undefined"
        >
          {{ sv.d }}
        </p>
      </div>
    </div>

    <!-- Section action -->
    <div class="flex justify-center">
      <NuxtLink :to="localePath('/services')" class="button btn-outline group">
        {{ home.button }}

        <Icon
          name="tabler:arrow-right"
          class="transition-transform duration-300 group-hover:translate-x-1"
        />
      </NuxtLink>
    </div>
  </section>
</template>
