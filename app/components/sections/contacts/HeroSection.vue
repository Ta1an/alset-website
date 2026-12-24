<script setup lang="ts">
const content = useContent();

const hero = computed(() => content.value.contacts.hero);
</script>

<template>
  <section
    class="top-section grid grid-cols-1 items-end gap-section lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"
  >
    <!-- Heading -->
    <div class="flex min-w-0 flex-col items-start gap-3 sm:gap-4">
      <SharedEyebrow :text="hero.eyebrow" />

      <h1>
        {{ hero.titleBefore }}

        <span class="block text-primary">
          {{ hero.titleHighlight }}
        </span>
      </h1>
    </div>

    <!-- Description -->
    <div class="lg:border-l-2 lg:border-primary/30 lg:pl-6 flex flex-col gap-4">
      <p class="max-w-xl leading-relaxed">
        {{ hero.subtitle }}
      </p>

      <div
        class="inline-flex items-center gap-2.5 text-sm font-medium text-text-muted"
      >
        <Icon
          :name="hero.availability.icon"
          aria-hidden="true"
          class="size-5 shrink-0 text-primary"
        />

        <span>
          {{ hero.availability.text }}
        </span>
      </div>
    </div>

    <div aria-hidden="true" class="lg:col-span-2 w-full border-b border-border" />
  </section>
</template>
