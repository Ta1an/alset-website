<script setup lang="ts">
type IconSize = "h3" | "h4";

type IconVariant = "primary" | "light";

withDefaults(
  defineProps<{
    name: string;
    size?: IconSize;
    variant?: IconVariant;
  }>(),
  {
    size: "h3",
    variant: "light",
  },
);

const sizes = {
  h3: {
    box: "size-12 sm:size-14",
    icon: "size-6 sm:size-7",
  },

  h4: {
    box: "size-10 sm:size-12",
    icon: "size-5 sm:size-6",
  },
};

const variants = {
  primary: "bg-white/10 text-white",
  light: "bg-light text-primary",
};
</script>

<template>
  <div
    class="inline-flex shrink-0 items-center justify-center rounded-xl shadow-sm"
    :class="[sizes[size].box, variants[variant]]"
  >
    <Icon :name="name" :class="sizes[size].icon" aria-hidden="true" />
  </div>
</template>
