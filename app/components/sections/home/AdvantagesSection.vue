<script setup lang="ts">
const localePath = useLocalePath();
const content = useContent();

const home = computed(() => content.value.home.advantages);
</script>

<template>
  <section
    class="grid grid-cols-1 lg:grid-cols-2 section-gap bg-surface shadow-m"
  >
    <!-- Left content -->
    <div class="flex flex-col content-gap items-start">
      <div class="flex flex-col gap-3 sm:gap-4">
        <SharedEyebrow :text="home.eyebrow" />

        <h2>
          {{ home.title }}
          <span class="text-primary">{{ home.titleHighlight }}</span>
        </h2>

        <p class="max-w-xl">{{ home.subtitle }}</p>
      </div>

      <NuxtLink :to="localePath('/contacts')" class="button btn-primary group">
        {{ home.ctaBtn }}
        <Icon
          name="tabler:arrow-up-right"
          class="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </NuxtLink>

      <!-- Additional note -->
      <div class="flex items-center gap-3">
        <div
          class="flex h-10 w-10 shrink-0 shadow-md items-center justify-center rounded-full bg-accent-light text-accent-hover"
        >
          <Icon name="tabler:shield-check" class="h-5 w-5" />
        </div>

        <p class="max-w-xs text-sm leading-relaxed text-text-muted">
          {{ home.note }}
        </p>
      </div>
    </div>

    <!-- Advantages grid -->
    <div class="grid grid-cols-1 card-gap sm:grid-cols-2">
      <article
        v-for="(item, index) in home.advantages"
        :key="item.n"
        class="card flex flex-col gap-3 sm:gap-4"
        :class="Number(index) % 2 === 1 ? 'sm:translate-y-8' : ''"
      >
        <!-- Card header -->
        <div class="flex items-center justify-between">
          <div
            class="flex h-12 w-12 items-center justify-center rounded-xl bg-bg-light shadow-md text-primary transition-all duration-300 group-hover:bg-accent group-hover:text-white"
          >
            <Icon :name="item.icon" class="h-6 w-6" />
          </div>

          <span class="text-sm font-semibold tracking-widest text-text-muted">
            {{ item.n }}
          </span>
        </div>

        <!-- Card content -->
        <div class="flex flex-1 flex-col sm:gap-3 gap-2">
          <h3
            class="text-lg font-semibold leading-snug text-navy transition-colors duration-300 group-hover:text-accent-hover"
          >
            {{ item.title }}
          </h3>

          <p class="text-sm">
            {{ item.description }}
          </p>
        </div>

        <!-- Bottom accent -->
        <div class="h-0.5 w-10 rounded-full bg-border" />
      </article>
    </div>
  </section>
</template>
