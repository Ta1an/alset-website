<script setup lang="ts">
const content = useContent();

const catalog = computed(() => content.value.cases.catalog);

const activeFilter = ref("all");

const filteredCases = computed(() => {
  if (activeFilter.value === "all") {
    return catalog.value.items;
  }

  return catalog.value.items.filter(
    (item: any) => item.category === activeFilter.value,
  );
});
</script>

<template>
  <section id="cases" class="flex flex-col gap-section scroll-mt-28">
    <div class="flex flex-col gap-content">
      <div class="flex flex-col items-start gap-4 sm:gap-5">
        <SharedEyebrow :text="catalog.eyebrow" />
        <h2>
          {{ catalog.title }}
        </h2>
      </div>

      <!-- Filters -->
      <div
        class="flex flex-wrap items-center gap-2 sm:gap-3"
        role="group"
        :aria-label="catalog.title"
      >
        <button
          v-for="filter in catalog.filters"
          :key="filter.id"
          type="button"
          :aria-pressed="activeFilter === filter.id"
          class="cursor-pointer rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5"
          :class="
            activeFilter === filter.id
              ? 'border-secondary bg-secondary text-white'
              : 'border-border bg-white text-text-muted hover:border-primary hover:text-primary'
          "
          @click="activeFilter = filter.id"
        >
          {{ filter.title }}
        </button>
      </div>
    </div>

    <!-- Cases grid -->
    <div class="grid gap-card grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <SectionsCasesCaseCard
        v-for="item in filteredCases"
        :key="item.id"
        :item="item"
      />
    </div>
  </section>
</template>
