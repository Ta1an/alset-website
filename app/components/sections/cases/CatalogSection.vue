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
  <section id="cases" class="flex flex-col section-gap scroll-mt-28">
    <!-- Section heading -->
    <div class="flex flex-col gap-4">
      <div class="flex flex-col items-start gap-3 sm:gap-4">
        <SharedEyebrow :text="catalog.eyebrow" />

        <h2>
          {{ catalog.title }}
        </h2>
      </div>

      <!-- Demo note -->
      <div class="flex items-start gap-3 text-sm text-text-muted">
        <Icon
          name="tabler:info-circle"
          class="mt-0.5 size-5 shrink-0 text-primary"
          aria-hidden="true"
        />

        <p>
          {{ catalog.demoNote }}
        </p>
      </div>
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

    <!-- Cases grid -->
    <div class="grid grid-cols-1 card-gap sm:grid-cols-2 lg:grid-cols-3">
      <SectionsCasesCaseCard
        v-for="item in filteredCases"
        :key="item.id"
        :item="item"
        :featured="activeFilter === 'all' && item.featured"
        :class="{
          'sm:col-span-2': activeFilter === 'all' && item.featured,
        }"
      />
    </div>
  </section>
</template>
