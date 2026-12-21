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
    class="inline-flex w-fit items-center gap-2.5 text-[11px] sm:text-xs font-medium uppercase tracking-widest leading-relaxed"
    :class="variant === 'light' ? 'text-white/70' : 'text-text-muted'"
  >
    <span
      aria-hidden="true"
      class="h-px w-6 shrink-0 rounded-full"
      :class="variant === 'light' ? 'bg-white/40' : 'bg-primary/60'"
    />

    {{ text }}
  </div>
</template>
