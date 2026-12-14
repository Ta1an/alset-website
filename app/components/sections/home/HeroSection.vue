<script setup lang="ts">
const content = useContent();
const localePath = useLocalePath();
const router = useRouter();

const home = computed(() => content.value.home);

useHead(() => ({
  title: `Alset Certification — ${content.value.nav.home}`,
}));

const product = ref("");

function submitCta() {
  router.push({
    path: localePath("/contacts"),
    query: product.value ? { product: product.value } : {},
  });
}

const images = [
  {
    src: "/images/hero-1.jpg",
    alt: "Флакон биологически активной добавки",
  },
  {
    src: "/images/hero-2.jpg",
    alt: "Капсулы и образцы продукции",
  },
  {
    src: "/images/hero-3.jpg",
    alt: "Документы для регистрации БАД",
  },
];
</script>

<template>
  <section class="top-section overflow-hidden">
    <!-- Main hero -->
    <div class="grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
      <!-- Left content -->
      <div class="flex gap-6 flex-col">
        <SharedEyebrow :text="home.eyebrow" />

        <h1>
          {{ home.titleBefore }}
          <span class="text-primary">
            {{ home.titleHighlight }}
          </span>
          {{ home.titleAfter }}
        </h1>

        <p class="max-w-xl">
          {{ home.subtitle }}
        </p>

        <!-- CTA buttons -->
        <div class="flex flex-wrap items-center gap-4">
          <NuxtLink :to="localePath('/contacts')" class="button btn-primary">
            {{ home.primary }}
            <Icon name="tabler:arrow-right" class="text-lg" />
          </NuxtLink>

          <NuxtLink :to="localePath('/services')" class="button btn-outline">
            {{ home.secondary }}
          </NuxtLink>
        </div>

        <div class="grid grid-cols-3 gap-4 border-t border-border pt-6">
          <div
            v-for="(stat, index) in home.stats"
            :key="index"
            class="flex flex-col gap-1"
          >
            <span
              class="text-[clamp(1.5rem,2vw,2.25rem)] font-heading font-semibold text-secondary"
            >
              {{ stat.n }}
            </span>

            <span class="text-sm leading-relaxed text-text-muted">
              {{ stat.l }}
            </span>
          </div>
        </div>
      </div>

      <!-- Right visual -->
      <div class="md:grid grid-cols-2 gap-4 hidden">
        <!-- Main image: spans two columns -->
        <div
          class="relative col-span-2 overflow-hidden rounded-3xl shadow-m group"
        >
          <img
            :src="images[0]?.src"
            :alt="images[0]?.alt"
            class="object-cover"
            fetchpriority="high"
          />
        </div>

        <!-- Secondary images -->
        <div
          v-for="img in images.slice(1)"
          :key="img.src"
          class="relative overflow-hidden rounded-outer shadow-m"
        >
          <img
            :src="img.src"
            :alt="img.alt"
            class="object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </div>

    <!-- Pillars -->
    <div
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 border-y border-border"
    >
      <div
        v-for="(p, index) in home.pillars"
        :key="p.title"
        class="flex items-center gap-4 p-5"
        :class="{
          'sm:border-r border-border/70': index !== 2,
        }"
      >
        <div
          class="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shadow-md"
        >
          <Icon :name="p.icon" class="text-primary text-3xl" />
        </div>

        <div class="flex flex-col gap-1">
          <h4>
            {{ p.title }}
          </h4>

          <p class="text-sm">
            {{ p.desc }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
