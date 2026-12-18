<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const home = computed(() => content.value.home.services);
</script>

<template>
  <section class="bg-surface shadow-m flex flex-col section-gap">
    <!-- Section heading -->
    <div class="flex flex-col items-start gap-3 sm:gap-4">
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
        :key="sv.title"
        class="card flex flex-col gap-3 sm:gap-4"
        :class="index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''"
      >
        <!-- Card header -->
        <div class="flex items-center justify-between">
          <div
            class="flex h-14 w-14 bg-bg-light shadow-md items-center justify-center rounded-2xl"
          >
            <Icon :name="sv.icon" class="h-7 w-7" />
          </div>

          <span class="text-sm font-semibold tracking-widest">
            {{ String(Number(index) + 1).padStart(2, "0") }}
          </span>
        </div>
        <div class="flex flex-col gap-2 sm:gap-3">
          <h3>
            {{ sv.title }}
          </h3>

          <p>
            {{ sv.d }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
