<script setup lang="ts">
const localePath = useLocalePath();
const content = useContent();

const home = computed(() => content.value.home.advantages);
</script>

<template>
  <section
    id="advantages"
    class="grid grid-cols-1 lg:grid-cols-2 section-gap items-center"
  >
    <!-- Left content -->
    <div class="flex flex-col content-gap items-start">
      <!-- Section heading -->
      <div class="flex flex-col gap-4 sm:gap-5">
        <SharedEyebrow :text="home.eyebrow" />

        <h2>
          {{ home.title }}
          <span class="text-primary">
            {{ home.titleHighlight }}
          </span>
        </h2>

        <p class="max-w-xl">
          {{ home.subtitle }}
        </p>
      </div>

      <!-- CTA -->
      <NuxtLink :to="localePath('/contacts')" class="button btn-primary group">
        {{ home.ctaBtn }}

        <Icon
          name="tabler:arrow-up-right"
          class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </NuxtLink>

      <!-- Additional note -->
      <div class="flex items-center gap-3 border-t border-border pt-4">
        <div
          class="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary shadow-sm shadow-black/20"
        >
          <Icon name="tabler:shield-check" class="size-5" />
        </div>

        <p class="text-sm text-text-muted">
          {{ home.note }}
        </p>
      </div>
    </div>

    <!-- Advantages grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 card-gap">
      <article
        v-for="(item, index) in home.advantages"
        :key="item.n"
        class="card flex flex-col gap-3 sm:gap-4 transition-colors duration-300 hover:border-primary/30"
        :class="{
          'lg:translate-y-8': Number(index) % 2 === 1,
        }"
      >
        <!-- Card header -->
        <div class="flex items-center justify-between">
          <div
            class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-bg-light shadow-sm shadow-black/20 text-primary"
          >
            <Icon :name="item.icon" class="size-6" />
          </div>

          <span class="text-sm font-semibold tracking-widest text-text-muted">
            {{ item.n }}
          </span>
        </div>

        <!-- Card content -->
        <div class="flex flex-col gap-2 sm:gap-3">
          <h4>
            {{ item.title }}
          </h4>

          <p class="text-sm text-text-muted">
            {{ item.description }}
          </p>
        </div>

        <!-- Bottom accent -->
        <div aria-hidden="true" class="h-0.5 w-10 rounded-full bg-border" />
      </article>
    </div>
  </section>
</template>
