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
  <section
    class="top-section overflow-hidden flex flex-col gap-10 lg:gap-12"
  >
    <!-- Main hero -->
    <div class="grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
      <!-- Left content -->
      <div class="flex flex-col items-start">
        <SharedEyebrow :text="home.eyebrow" class="mb-6" />

        <h1
          class="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight mb-6"
        >
          {{ home.titleBefore }}
          <span class="text-accent">
            {{ home.titleHighlight }}
          </span>
          {{ home.titleAfter }}
        </h1>

        <p
          class="text-base sm:text-lg lg:text-xl text-text-muted leading-relaxed max-w-xl mb-8"
        >
          {{ home.subtitle }}
        </p>

        <!-- CTA buttons -->
        <div class="flex flex-wrap items-center gap-3 sm:gap-4">
          <NuxtLink :to="localePath('/contacts')" class="button btn-accent">
            {{ home.primary }}
            <Icon name="tabler:arrow-right" class="text-lg" />
          </NuxtLink>

          <NuxtLink :to="localePath('/services')" class="button btn-outline">
            {{ home.secondary }}
          </NuxtLink>
        </div>

        <div class="grid grid-cols-3 gap-4 border-t border-border pt-6 mt-8">
          <div
            v-for="(stat, index) in home.stats"
            :key="index"
            class="flex flex-col gap-1"
          >
            <span
              class="text-2xl sm:text-3xl font-heading font-semibold text-navy"
            >
              {{ stat.n }}
            </span>

            <span class="text-xs sm:text-sm leading-relaxed text-text-muted">
              {{ stat.l }}
            </span>
          </div>
        </div>
      </div>

      <!-- Right visual -->
      <div class="md:grid grid-cols-2 gap-3 hidden">
        <!-- Main image: spans two columns -->
        <div class="relative col-span-2 overflow-hidden rounded-3xl shadow-m group">
          <img
            :src="images[0]?.src"
            :alt="images[0]?.alt"
            class="object-cover transition-transform duration-700 group-hover:scale-105"
            fetchpriority="high"
          />
        </div>

        <!-- Secondary images -->
        <div
          v-for="img in images.slice(1)"
          :key="img.src"
          class="relative overflow-hidden rounded-2xl group shadow-m"
        >
          <img
            :src="img.src"
            :alt="img.alt"
            class="object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      </div>
    </div>

    <!-- Pillars -->
    <div
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 border-y border-border/70"
    >
      <div
        v-for="(p, index) in home.pillars"
        :key="p.title"
        class="flex items-center gap-4 py-5 px-3 sm:px-5"
        :class="{
          'sm:border-r border-border/70': index !== 2,
        }"
      >
        <div
          class="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shadow-md"
        >
          <Icon :name="p.icon" class="text-accent text-3xl" />
        </div>

        <div>
          <h4 class="font-heading font-semibold text-navy mb-1">
            {{ p.title }}
          </h4>

          <p class="text-sm text-text-muted leading-relaxed">
            {{ p.desc }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
