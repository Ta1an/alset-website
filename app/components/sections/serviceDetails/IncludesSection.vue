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
  <section id="includes" class="flex flex-col gap-section scroll-mt-28">
    <!-- Section heading -->
    <div class="flex max-w-4xl flex-col items-start gap-4 sm:gap-5">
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
      class="grid grid-cols-1 sm:grid-cols-2 gap-card"
      :class="hasFeatured ? 'xl:grid-cols-4' : 'lg:grid-cols-3'"
    >
      <article
        v-for="(item, index) in items"
        :key="item.id"
        class="relative isolate flex flex-col overflow-hidden card"
        :class="
          item.featured
            ? 'sm:col-span-2 xl:row-span-2 bg-secondary shadow-m p-5 sm:p-7 lg:p-8 gap-content'
            : ' gap-3 sm:gap-4'
        "
      >
        <!-- Featured decoration -->
        <div
          v-if="item.featured"
          aria-hidden="true"
          class="pointer-events-none absolute -bottom-32 -right-32 -z-10 size-96 rounded-full border border-white/10"
        />

        <!-- Card header -->
        <div class="flex items-center justify-between gap-4">
          <SharedIconBox
            :name="item.icon"
            :size="item.featured ? 'h3' : 'h4'"
            :variant="item.featured ? 'primary' : 'light'"
          />

          <!-- Number -->
          <span
            aria-hidden="true"
            class="font-heading font-medium tabular-nums"
            :class="
              item.featured
                ? 'text-2xl sm:text-3xl text-white/35'
                : 'text-xs sm:text-sm tracking-widest text-muted'
            "
          >
            {{ String(index + 1).padStart(2, "0") }}
          </span>
        </div>

        <!-- Card content -->
        <div class="flex flex-col gap-2 sm:gap-3">
          <component
            :is="item.featured ? 'h3' : 'h4'"
            :class="item.featured ? 'text-white' : ''"
          >
            {{ item.title }}
          </component>

          <p :class="item.featured ? 'text-white/75' : 'text-sm text-muted'">
            {{ item.description }}
          </p>
        </div>

        <!-- Optional checklist -->
        <ul
          v-if="item.points?.length"
          class="flex flex-col gap-3 border-t pt-5"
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
              :class="item.featured ? 'text-white/80' : 'text-primary'"
              aria-hidden="true"
            />

            <span
              class="text-sm leading-relaxed"
              :class="item.featured ? 'text-white/85' : 'text-muted'"
            >
              {{ point }}
            </span>
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>
