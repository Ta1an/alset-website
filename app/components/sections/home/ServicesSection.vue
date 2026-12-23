<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const services = computed(() => content.value.home.services);
</script>

<template>
  <section class="bg-surface shadow-lg flex flex-col gap-section">
    <!-- Section heading -->
    <div class="flex flex-col items-start gap-4 sm:gap-5">
      <SharedEyebrow :text="services.eyebrow" />

      <h2>
        {{ services.title }}
      </h2>

      <p class="max-w-2xl">
        {{ services.subtitle }}
      </p>
    </div>

    <!-- Services grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-card">
      <div
        v-for="(sv, index) in services.services"
        :key="sv.id"
        class="flex flex-col gap-2 sm:gap-3"
        :class="sv.featured ? 'sm:col-span-2 bg-secondary card' : 'card'"
      >
        <!-- Card header -->
        <div class="flex items-center justify-between">
          <SharedIconBox
            :name="sv.icon"
            :variant="sv.featured ? 'primary' : 'light'"
          />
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
    <div class="mx-auto">
      <NuxtLink :to="localePath('/services')" class="button btn-outline group">
        {{ services.button }}

        <Icon
          name="tabler:arrow-right"
          class="transition-transform duration-300 group-hover:translate-x-1"
        />
      </NuxtLink>
    </div>
  </section>
</template>
