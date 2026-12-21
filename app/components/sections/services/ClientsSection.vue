<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const clients = computed(() => content.value.services.clients);
</script>

<template>
  <section
    id="clients"
    class="bg-surface shadow-md shadow-black/20 grid grid-cols-1 items-start lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] section-gap"
  >
    <!-- Left content -->
    <div class="flex flex-col items-start content-gap">
      <!-- Heading group -->
      <div class="flex flex-col items-start gap-4 sm:gap-5">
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
          class="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </NuxtLink>
    </div>

    <!-- Clients list -->
    <ul
      class="flex flex-col border-y border-border divide-y divide-border"
    >
      <li
        v-for="(item, index) in clients.items"
        :key="item.icon"
        class="grid grid-cols-[auto_auto_minmax(0,1fr)] items-start gap-3 py-5 sm:gap-4 sm:py-6 lg:py-7"
      >
        <!-- Number -->
        <span
          class="text-xs font-medium tracking-widest text-text-muted sm:text-sm"
          aria-hidden="true"
        >
          {{ String(Number(index) + 1).padStart(2, "0") }}
        </span>

        <!-- Icon -->
        <div
          class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary sm:size-12 shadow-sm shadow-black/20"
        >
          <Icon :name="item.icon" class="size-5 sm:size-6" aria-hidden="true" />
        </div>

        <!-- Content -->
        <div class="flex min-w-0 flex-col gap-2">
          <h4>
            {{ item.title }}
          </h4>

          <p class="text-base  text-text-muted">
            {{ item.description }}
          </p>
        </div>
      </li>
    </ul>
  </section>
</template>
