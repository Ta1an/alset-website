<script setup lang="ts">
const content = useContent();

const catalog = computed(() => content.value.articles.catalog);

const activeFilter = ref("all");

const articles = computed(() => {
  if (activeFilter.value === "all") {
    return catalog.value.items;
  }

  return catalog.value.items.filter(
    (item) => item.category === activeFilter.value,
  );
});

function getCategoryLabel(category: string) {
  return (
    catalog.value.filters.find((filter) => filter.id === category)?.title ?? ""
  );
}
</script>

<template>
  <section id="articles" class="flex flex-col gap-section scroll-mt-28">
    <!-- Section heading -->
    <div class="flex flex-col gap-content">
      <div class="flex flex-col items-start gap-4 sm:gap-5">
        <SharedEyebrow :text="catalog.eyebrow" />
        <h2>
          {{ catalog.title }}
        </h2>
      </div>

      <!-- Article filters -->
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

    <!-- Regular articles -->
    <div
      v-if="articles.length"
      class="grid grid-cols-1 gap-card md:grid-cols-2"
    >
      <SectionsArticlesArticleCard
        v-for="item in articles"
        :key="item.id"
        :item="item"
        :category-label="getCategoryLabel(item.category)"
        :demo-label="catalog.demoLabel"
      />
    </div>

    <!-- Empty state -->
    <div
      v-else
      class="flex flex-col items-center gap-4 rounded-outer border border-border p-10 text-center sm:p-16"
      role="status"
    >
      <Icon
        name="tabler:article"
        aria-hidden="true"
        class="size-10 text-primary/50"
      />

      <p class="text-text-muted">
        {{ catalog.empty }}
      </p>
    </div>
  </section>
</template>
