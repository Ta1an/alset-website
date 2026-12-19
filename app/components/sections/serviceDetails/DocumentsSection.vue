<script setup lang="ts">
type DocumentGroup = {
  id: string;
  icon: string;
  title: string;
  items: string[];
};

type DocumentAssistance = {
  icon: string;
  title: string;
  description: string;
  note?: string;
  btn: string;
  to?: string;
};

defineProps<{
  eyebrow: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;

  groups: DocumentGroup[];
  assistance?: DocumentAssistance;
}>();

const localePath = useLocalePath();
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

      <p v-if="subtitle" class="max-w-3xl">
        {{ subtitle }}
      </p>
    </div>

    <!-- Section content -->
    <div
      class="grid grid-cols-1 items-start"
      :class="{
        'lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] section-gap':
          assistance,
      }"
    >
      <!-- Documents list -->
      <div class="flex flex-col divide-y divide-border border-y border-border">
        <div
          v-for="(group, index) in groups"
          :key="group.id"
          class="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 sm:gap-6 py-6 sm:py-8 lg:py-10"
        >
          <!-- Number and icon -->
          <div
            class="flex size-11 sm:size-14 shrink-0 items-center justify-center rounded-2xl bg-bg-light text-primary shadow-s"
          >
            <Icon :name="group.icon" class="size-6 sm:size-7" />
          </div>

          <!-- Group content -->
          <div class="flex flex-col gap-3 sm:gap-4">
            <h3>
              {{ String(index + 1).padStart(2, "0") }}.

              {{ group.title }}
            </h3>

            <ul class="flex flex-col gap-3">
              <li
                v-for="(item, itemIndex) in group.items"
                :key="itemIndex"
                class="flex items-start gap-3"
              >
                <Icon
                  name="tabler:check"
                  aria-hidden="true"
                  class="mt-1 size-5 shrink-0 text-primary"
                />

                <p class="leading-relaxed">
                  {{ item }}
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Assistance card -->
      <aside
        v-if="assistance"
        class="card flex flex-col content-gap lg:sticky lg:top-28"
      >
        <!-- Assistance header -->
        <div class="flex flex-col items-start gap-3 sm:gap-4">
          <div
            class="flex size-14 sm:size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-s"
          >
            <Icon :name="assistance.icon" class="size-7 sm:size-8" />
          </div>

          <h3>
            {{ assistance.title }}
          </h3>

          <p>
            {{ assistance.description }}
          </p>
        </div>

        <!-- Important note -->
        <div
          v-if="assistance.note"
          class="flex items-start gap-3 border-t border-border pt-5"
        >
          <Icon
            name="tabler:info-circle"
            aria-hidden="true"
            class="size-5 shrink-0 text-primary"
          />

          <p class="text-sm leading-relaxed text-text-muted">
            {{ assistance.note }}
          </p>
        </div>

        <!-- CTA -->
        <NuxtLink
          :to="localePath(assistance.to || '/contacts')"
          class="button btn-primary group"
        >
          {{ assistance.btn }}

          <Icon
            name="tabler:arrow-up-right"
            class="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </NuxtLink>
      </aside>
    </div>
  </section>
</template>
