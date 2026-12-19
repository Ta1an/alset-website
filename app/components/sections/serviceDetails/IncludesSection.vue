<script setup lang="ts">
type IncludeItem = {
  id: string;
  icon: string;
  title: string;
  description: string;
  featured?: boolean;
  points?: string[];
};

const props = defineProps<{
  eyebrow: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  items: IncludeItem[];
}>();

const hasFeatured = computed(() => props.items.some((item) => item.featured));
</script>

<template>
  <section class="flex flex-col section-gap">
    <!-- Section heading -->
    <div class="flex max-w-4xl flex-col items-start gap-3 sm:gap-4">
      <SharedEyebrow :text="eyebrow" />

      <h2>
        {{ title }}

        <span v-if="titleHighlight" class="text-primary">
          {{ titleHighlight }}
        </span>
      </h2>

      <p v-if="subtitle" class="max-w-2xl">
        {{ subtitle }}
      </p>
    </div>

    <!-- Bento grid -->
    <div
      class="grid grid-cols-1 sm:grid-cols-2 card-gap"
      :class="hasFeatured ? 'xl:grid-cols-4' : 'lg:grid-cols-3'"
    >
      <article
        v-for="(item, index) in items"
        :key="item.id"
        class="relative overflow-hidden flex flex-col card"
        :class="
          item.featured
            ? 'sm:col-span-2 xl:row-span-2 content-gap'
            : 'gap-3 sm:gap-4'
        "
        :style="item.featured ? { background: 'var(--gradient)' } : undefined"
      >
        <!-- Featured decoration -->
        <div
          v-if="item.featured"
          aria-hidden="true"
          class="pointer-events-none absolute -bottom-32 -right-32 size-96 rounded-full border border-white/10"
        />

        <div
          v-if="item.featured"
          aria-hidden="true"
          class="pointer-events-none absolute -bottom-20 -right-20 size-72 rounded-full border border-white/10"
        />

        <!-- Card header -->
        <div class="relative flex items-center justify-between">
          <div
            class="flex shrink-0 items-center justify-center rounded-2xl"
            :class="
              item.featured
                ? 'size-16 sm:size-20 bg-white/10 text-white'
                : 'size-12 sm:size-14 bg-bg-light text-primary shadow-md'
            "
          >
            <Icon
              :name="item.icon"
              :class="item.featured ? 'size-8 sm:size-10' : 'size-6 sm:size-7'"
            />
          </div>

          <!-- Number -->
          <span
            class="font-heading font-semibold tabular-nums"
            :class="
              item.featured
                ? 'text-4xl sm:text-5xl text-white/30'
                : 'text-sm tracking-widest text-text-muted'
            "
          >
            {{ String(index + 1).padStart(2, "0") }}
          </span>
        </div>

        <!-- Card content -->
        <div class="relative flex flex-col gap-2 sm:gap-3">
          <h3 :class="{ 'text-white': item.featured }">
            {{ item.title }}
          </h3>

          <p
            :class="{
              'text-white/75': item.featured,
            }"
          >
            {{ item.description }}
          </p>
        </div>

        <!-- Optional checklist -->
        <ul
          v-if="item.points?.length"
          class="relative flex flex-col gap-3 border-t pt-5"
          :class="item.featured ? 'border-white/15' : 'border-border'"
        >
          <li
            v-for="(point, pointIndex) in item.points"
            :key="pointIndex"
            class="flex items-start gap-3"
          >
            <Icon
              name="tabler:circle-check"
              class="mt-0.5 size-5 shrink-0"
              :class="item.featured ? 'text-white/90' : 'text-primary'"
            />

            <span :class="item.featured ? 'text-white/85' : 'text-text-muted'">
              {{ point }}
            </span>
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>
