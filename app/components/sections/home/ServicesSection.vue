<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const home = computed(() => content.value.home);
</script>

<template>
  <section class="flex flex-col gap-12">
    <!-- Section heading -->
    <div class="max-w-3xl">
      <SharedEyebrow :text="home.servicesSection.eyebrow" />

      <h2 class="mb-6">
        {{ home.servicesSection.title }}
      </h2>

      <p class="max-w-2xl">
        {{ home.servicesSection.subtitle }}
      </p>
    </div>

    <!-- Services grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <div
        v-for="(sv, index) in home.services"
        :key="sv.title"
        class="group relative isolate overflow-hidden rounded-2xl border p-6 sm:p-7 flex flex-col gap-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-m"
        :class="
          index === 0
            ? 'sm:col-span-2 lg:col-span-2 bg-[var(--accent-light)] border-[var(--accent-border)]'
            : 'bg-white border-[var(--border)] hover:border-[var(--accent-border)]'
        "
      >
        <!-- Decorative element -->
        <div
          v-if="index === 0"
          class="absolute -right-16 -top-20 w-64 h-64 rounded-full border border-[var(--accent-border)]/50 pointer-events-none"
        />

        <div
          v-if="index === 0"
          class="absolute -right-8 -top-12 w-48 h-48 rounded-full border border-[var(--accent-border)]/40 pointer-events-none"
        />

        <!-- Card header -->
        <div class="relative z-10 flex items-center justify-between">
          <div
            class="flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110"
            :class="
              index === 0
                ? 'bg-[var(--accent)] text-white'
                : 'bg-[var(--bg)] text-primary group-hover:bg-[var(--accent)] group-hover:text-white'
            "
          >
            <Icon :name="sv.icon" class="h-7 w-7" />
          </div>

          <span
            class="text-sm font-semibold tracking-widest transition-colors duration-300"
            :class="
              index === 0
                ? 'text-[var(--accent-hover)]'
                : 'text-text-muted group-hover:text-[var(--accent)]'
            "
          >
            {{ String(index + 1).padStart(2, "0") }}
          </span>
        </div>

        <!-- Card content -->
        <div class="relative z-10 max-w-xl">
          <h3
            class="font-heading font-semibold mb-3 transition-colors duration-300"
            :class="
              index === 0
                ? 'text-2xl sm:text-3xl text-navy'
                : 'text-xl text-navy group-hover:text-[var(--accent-hover)]'
            "
          >
            {{ sv.title }}
          </h3>

          <p class="text-sm sm:text-base leading-relaxed text-text-muted">
            {{ sv.d }}
          </p>
        </div>

        <!-- Bottom accent -->
        <div
          class="relative z-10 mt-auto h-[2px] w-10 rounded-full transition-all duration-500 group-hover:w-full"
          :class="
            index === 0
              ? 'bg-[var(--accent)]'
              : 'bg-[var(--border)] group-hover:bg-[var(--accent)]'
          "
        />
      </div>
    </div>

    <!-- All services button -->
    <div class="text-center">
      <NuxtLink :to="localePath('/services')" class="button btn-outline group">
        {{ home.servicesButton }}

        <Icon
          name="tabler:arrow-right"
          class="text-base transition-transform duration-300 group-hover:translate-x-1"
        />
      </NuxtLink>
    </div>
  </section>
</template>
