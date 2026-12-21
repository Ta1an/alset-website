<script setup lang="ts">
type OverviewNote = {
  title: string;
  description: string;
};

type FactItem = {
  id: string;
  label: string;
  value: string;
};

type OverviewFacts = {
  icon: string;
  title: string;
  items: FactItem[];
};

defineProps<{
  eyebrow: string;
  title: string;
  titleHighlight?: string;
  paragraphs: string[];

  note?: OverviewNote;
  facts?: OverviewFacts;
}>();
</script>

<template>
  <section
    id="overview"
    class="grid grid-cols-1 items-start section-gap scroll-mt-28"
    :class="{
      'lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]': facts,
    }"
  >
    <!-- Left content -->
    <div class="flex flex-col content-gap">
      <!-- Section heading -->
      <div class="flex max-w-4xl flex-col items-start gap-4 sm:gap-5">
        <SharedEyebrow :text="eyebrow" />

        <h2>
          {{ title }}

          <span v-if="titleHighlight" class="text-primary">
            {{ titleHighlight }}
          </span>
        </h2>

        <!-- Description -->
        <p
          v-for="(paragraph, index) in paragraphs"
          :key="index"
          class="leading-relaxed"
        >
          {{ paragraph }}
        </p>
      </div>

      <!-- Important note -->
      <div
        v-if="note"
        class="flex items-start gap-3 border-t border-border pt-5 sm:gap-4"
      >
        <div
          class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary sm:size-11"
        >
          <Icon name="tabler:info-circle" class="size-6" aria-hidden="true" />
        </div>

        <div class="flex min-w-0 flex-col gap-1.5">
          <h3>
            {{ note.title }}
          </h3>

          <p class="text-base">
            {{ note.description }}
          </p>  
        </div>
      </div>
    </div>

    <!-- Right content -->
    <aside v-if="facts" class="card flex flex-col gap-4 sm:gap-5">
      <!-- Facts header -->
      <div class="flex items-center gap-3">
        <div
          class="flex size-11 shadow-sm shadow-black/20 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary sm:size-12"
        >
          <Icon :name="facts.icon" class="size-6" aria-hidden="true" />
        </div>

        <h4>
          {{ facts.title }}
        </h4>
      </div>

      <!-- Facts list -->
      <dl class="flex flex-col divide-y divide-border border-t border-border">
        <div
          v-for="item in facts.items"
          :key="item.id"
          class="flex flex-col gap-1.5 py-3.5 last:pb-0 sm:py-4"
        >
          <dt class="text-xs font-medium text-text-muted sm:text-sm">
            {{ item.label }}
          </dt>

          <dd
            class="font-medium text-base"
          >
            {{ item.value }}
          </dd>
        </div>
      </dl>
    </aside>
  </section>
</template>
