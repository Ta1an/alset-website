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
  <section
    id="documents"
    class="flex flex-col section-gap scroll-mt-28"
  >
    <!-- Section heading -->
    <div class="flex max-w-4xl flex-col items-start gap-4 sm:gap-5">
      <SharedEyebrow :text="eyebrow" />

      <h2>
        {{ title }}

        <span
          v-if="titleHighlight"
          class="text-primary"
        >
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
      <div
        class="flex flex-col divide-y divide-border border-y border-border"
      >
        <article
          v-for="(group, index) in groups"
          :key="group.id"
          class="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 py-5 sm:gap-5 sm:py-7"
        >
          <!-- Group icon -->
          <div
            class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary sm:size-12 shadow-sm shadow-black/20"
          >
            <Icon
              :name="group.icon"
              class="size-5 sm:size-6"
              aria-hidden="true"
            />
          </div>

          <!-- Group content -->
          <div class="flex flex-col gap-3 sm:gap-4">
            <!-- Group heading -->
            <div class="flex items-baseline gap-3">
              <span
                aria-hidden="true"
                class="shrink-0 text-base font-medium tracking-widest text-text-muted"
              >
                {{ String(index + 1).padStart(2, "0") }}
              </span>

              <h3>
                {{ group.title }}
              </h3>
            </div>

            <!-- Documents checklist -->
            <ul class="flex flex-col gap-2.5 sm:gap-3">
              <li
                v-for="(item, itemIndex) in group.items"
                :key="itemIndex"
                class="flex items-start gap-3"
              >
                <Icon
                  name="tabler:check"
                  aria-hidden="true"
                  class="mt-0.5 size-4 shrink-0 text-primary"
                />

                <span
                  class="text-sm leading-relaxed text-text-muted sm:text-base"
                >
                  {{ item }}
                </span>
              </li>
            </ul>
          </div>
        </article>
      </div>

      <!-- Assistance card -->
      <aside
        v-if="assistance"
        class="card flex flex-col gap-5 sm:gap-6 lg:sticky lg:top-28"
      >
        <!-- Assistance heading -->
        <div class="flex flex-col items-start gap-3 sm:gap-4">
          <div
            class="flex size-12 items-center justify-center rounded-xl bg-primary/8 text-primary sm:size-14"
          >
            <Icon
              :name="assistance.icon"
              class="size-6 sm:size-7"
              aria-hidden="true"
            />
          </div>

          <h3>
            {{ assistance.title }}
          </h3>

          <p class="text-base">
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
            class="mt-0.5 size-5 shrink-0 text-primary"
          />

          <p class="text-xs leading-relaxed text-text-muted sm:text-sm">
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
            class="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </NuxtLink>
      </aside>
    </div>
  </section>
</template>