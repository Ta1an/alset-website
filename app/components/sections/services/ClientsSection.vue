<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const clients = computed(() => content.value.services.clients);
</script>

<template>
  <section
    class="bg-surface shadow-m grid grid-cols-1 items-start lg:grid-cols-[0.8fr_1.2fr] section-gap"
  >
    <!-- Left content -->
    <div class="flex flex-col items-start content-gap">
      <!-- Heading group -->
      <div class="flex flex-col items-start gap-3 sm:gap-4">
        <SharedEyebrow :text="clients.eyebrow" />
        <h2>
          {{ clients.title }}

          <span class="text-primary">
            {{ clients.titleHighlight }}
          </span>
        </h2>

        <p class="max-w-xl">
          {{ clients.subtitle }}
        </p>
      </div>

      <!-- CTA button -->
      <NuxtLink :to="localePath('/contacts')" class="button btn-primary group">
        {{ clients.btn }}

        <Icon
          name="tabler:arrow-right"
          class="transition-transform duration-300 group-hover:translate-x-1"
        />
      </NuxtLink>
    </div>

    <!-- Right content -->
    <div class="flex flex-col border-y border-border divide-y divide-border">
      <div
        v-for="(item, index) in clients.items"
        :key="item.icon"
        class="grid grid-cols-[auto_auto_minmax(0,1fr)] items-start gap-3 sm:gap-4 py-5 sm:py-6 lg:py-8"
      >
        <!-- Number -->
        <span
          class="pt-1 text-xs sm:text-sm font-semibold tracking-widest text-text-muted"
        >
          {{ String(Number(index) + 1).padStart(2, "0") }}
        </span>

        <!-- Icon -->
        <div
          class="flex size-11 sm:size-14 shrink-0 items-center justify-center rounded-2xl bg-bg-light text-primary shadow-s"
        >
          <Icon :name="item.icon" class="size-6 sm:size-7" />
        </div>

        <!-- Content -->
        <div class="flex flex-col gap-2">
          <h3>
            {{ item.title }}
          </h3>

          <p>
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
