<script setup lang="ts">
const content = useContent();

const catalog = computed(() => content.value.articles.catalog);

const activeFilter = ref("all");

const filteredArticles = computed(() => {
  if (activeFilter.value === "all") {
    return catalog.value.items;
  }

  return catalog.value.items.filter(
    (item) => item.category === activeFilter.value,
  );
});

const featuredArticle = computed(() => {
  if (activeFilter.value !== "all") return undefined;

  return filteredArticles.value.find((item) => item.featured);
});

const regularArticles = computed(() =>
  filteredArticles.value.filter(
    (item) => item.id !== featuredArticle.value?.id,
  ),
);

function getCategoryLabel(category: string) {
  return (
    catalog.value.filters.find((filter) => filter.id === category)?.title ?? ""
  );
}
</script>

<template>
  <section id="articles" class="flex flex-col section-gap scroll-mt-28">
    <!-- Section heading -->
    <div class="flex flex-col items-start gap-3 sm:gap-4">
      <SharedEyebrow :text="catalog.eyebrow" />

      <h2>
        {{ catalog.title }}
      </h2>

      <!-- Temporary demo note -->
      <div class="flex max-w-3xl items-start gap-3 text-sm text-text-muted">
        <Icon
          name="tabler:info-circle"
          aria-hidden="true"
          class="mt-0.5 size-5 shrink-0 text-primary"
        />

        <p>
          {{ catalog.demoNote }}
        </p>
      </div>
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

    <!-- Articles -->
    <div v-if="filteredArticles.length" class="flex flex-col card-gap">
      <!-- Featured article -->
      <SectionsArticlesArticleCard
        v-if="featuredArticle"
        :item="featuredArticle"
        :category-label="getCategoryLabel(featuredArticle.category)"
        :featured-label="catalog.featuredLabel"
        :demo-label="catalog.demoLabel"
        featured
      />

      <!-- Regular articles -->
      <div
        v-if="regularArticles.length"
        class="grid grid-cols-1 card-gap md:grid-cols-2"
      >
        <SectionsArticlesArticleCard
          v-for="item in regularArticles"
          :key="item.id"
          :item="item"
          :category-label="getCategoryLabel(item.category)"
          :demo-label="catalog.demoLabel"
        />
      </div>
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
