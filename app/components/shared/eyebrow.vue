<script setup lang="ts">
withDefaults(
  defineProps<{
    text: string;
    variant?: "default" | "light";
  }>(),
  {
    variant: "default",
  },
);
</script>

<template>
  <div
    class="inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-white"
    :class="{
      'bg-white/10 ring-1 ring-white/15': variant === 'light',
    }"
    :style="{
      background: variant === 'default' ? 'var(--gradient)' : undefined,
    }"
  >
    <span class="size-1.5 shrink-0 rounded-full bg-white" />

    {{ text }}
  </div>
</template>
