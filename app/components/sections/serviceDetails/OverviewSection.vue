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
  <section class="grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] section-gap">
    <div class="flex flex-col content-gap">
      <div class="flex max-w-4xl flex-col items-start gap-3 sm:gap-4">
        <SharedEyebrow :text="eyebrow" />

        <h2>
          {{ title }}

          <span v-if="titleHighlight" class="text-primary">
            {{ titleHighlight }}
          </span>
        </h2>

        <p
          v-for="(paragraph, index) in paragraphs"
          :key="index"
          class="leading-relaxed"
        >
          {{ paragraph }}
        </p>
      </div>

      <div
        v-if="note"
        class="flex items-start gap-3 sm:gap-4 border-t border-border pt-5 sm:pt-6"
      >
        <div
          class="flex size-10 sm:size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
        >
          <Icon name="tabler:info-circle" class="size-6" />
        </div>

        <div class="flex flex-col gap-1">
          <h4>
            {{ note.title }}
          </h4>

          <p class="text-sm">
            {{ note.description }}
          </p>
        </div>
      </div>
    </div>

    <!-- Right content -->
    <aside v-if="facts" class="card min-w-0 flex flex-col content-gap">
      <!-- Facts header -->
      <div class="flex flex-col items-start gap-3 sm:gap-4">
        <div
          class="flex size-12 sm:size-14 items-center justify-center rounded-2xl bg-bg-light text-primary shadow-s"
        >
          <Icon :name="facts.icon" class="size-6 sm:size-7" />
        </div>

        <h3>
          {{ facts.title }}
        </h3>
      </div>

      <!-- Facts list -->
      <dl class="flex flex-col divide-y divide-border">
        <div
          v-for="item in facts.items"
          :key="item.id"
          class="flex flex-col gap-1 py-3 sm:py-4 first:pt-0 last:pb-0"
        >
          <dt class="text-sm text-text-muted">
            {{ item.label }}
          </dt>

          <dd class="font-medium text-primary">
            {{ item.value }}
          </dd>
        </div>
      </dl>
    </aside>
  </section>
</template>
