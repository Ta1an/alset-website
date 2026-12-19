<script setup lang="ts">
type BreadcrumbItem = {
  label: string;
  to?: string;
};

const props = withDefaults(
  defineProps<{
    items: BreadcrumbItem[];
    showHome?: boolean;
  }>(),
  {
    showHome: true,
  },
);

const content = useContent();
const localePath = useLocalePath();

const breadcrumbs = computed<BreadcrumbItem[]>(() => [
  ...(props.showHome
    ? [
        {
          label: content.value.nav.home,
          to: "/",
        },
      ] 
    : []),

  ...props.items,
]);
</script>

<template>
  <nav
    v-if="breadcrumbs.length"
    :aria-label="content.common.breadcrumbs"
    class="text-sm text-text-muted"
  >
    <ol class="flex flex-wrap items-center gap-x-2 gap-y-1">
      <li
        v-for="(item, index) in breadcrumbs"
        :key="index"
        class="flex min-w-0 items-center gap-2"
      >
        <!-- Separator -->
        <Icon
          v-if="index > 0"
          name="tabler:chevron-right"
          aria-hidden="true"
          class="size-4 shrink-0"
        />

        <!-- Navigation link -->
        <NuxtLink
          v-if="item.to && index !== breadcrumbs.length - 1"
          :to="localePath(item.to)"
          class="transition-colors duration-300 hover:text-primary"
        >
          {{ item.label }}
        </NuxtLink>

        <!-- Current page or plain text -->
        <span
          v-else
          :aria-current="index === breadcrumbs.length - 1 ? 'page' : undefined"
          :class="{
            'font-medium text-primary': index === breadcrumbs.length - 1,
          }"
        >
          {{ item.label }}
        </span>
      </li>
    </ol>
  </nav>
</template>
