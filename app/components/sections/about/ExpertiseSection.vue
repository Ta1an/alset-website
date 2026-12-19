<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();

const expertise = computed(() => content.value.about.expertise);
</script>

<template>
  <section
    class="grid grid-cols-1 items-start
           lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]
           section-gap"
  >
    <!-- Left content -->
    <div class="flex min-w-0 flex-col items-start content-gap">
      <div class="flex flex-col items-start gap-3 sm:gap-4">
        <SharedEyebrow :text="expertise.eyebrow" />

        <h2>
          {{ expertise.title }}

          <span class="block text-primary">
            {{ expertise.titleHighlight }}
          </span>
        </h2>

        <p class="max-w-xl">
          {{ expertise.subtitle }}
        </p>
      </div>

      <!-- Services link -->
      <NuxtLink
        :to="localePath('/services')"
        class="group inline-flex items-center
               gap-2 font-semibold text-primary"
      >
        {{ expertise.btn }}

        <Icon
          name="tabler:arrow-up-right"
          aria-hidden="true"
          class="size-5 shrink-0
                 transition-transform duration-300
                 motion-safe:group-hover:translate-x-0.5
                 motion-safe:group-hover:-translate-y-0.5"
        />
      </NuxtLink>
    </div>

    <!-- Expertise grid -->
    <div
      class="grid min-w-0 grid-cols-1 sm:grid-cols-2
             border-t border-border"
    >
      <article
        v-for="item in expertise.items"
        :key="item.id"
        class="flex min-w-0 flex-col items-start
               gap-4 sm:gap-5
               border-b border-border
               py-6 sm:p-6 xl:p-8
               sm:odd:border-r
               sm:odd:pl-0 sm:even:pr-0"
      >
        <!-- Icon -->
        <Icon
          :name="item.icon"
          aria-hidden="true"
          class="size-8 sm:size-10 text-primary"
        />

        <!-- Content -->
        <div class="flex flex-col gap-2 sm:gap-3">
          <h3>
            {{ item.title }}
          </h3>

          <p class="leading-relaxed">
            {{ item.description }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>