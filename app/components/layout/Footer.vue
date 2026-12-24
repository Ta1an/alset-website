<script setup lang="ts">
import { useAssetPath } from "~/composables/useAssetPath";

const localePath = useLocalePath();
const content = useContent();
const assetPath = useAssetPath();

const year = new Date().getFullYear();

const footer = computed(() => content.value.footer);

const links = computed(() => [
  {
    to: localePath("/"),
    label: content.value.nav.home,
  },
  {
    to: localePath("/services"),
    label: content.value.nav.services,
  },
  {
    to: localePath("/about"),
    label: content.value.nav.about,
  },
  {
    to: localePath("/cases"),
    label: content.value.nav.cases,
  },
  {
    to: localePath("/articles"),
    label: content.value.nav.articles,
  },
  {
    to: localePath("/contacts"),
    label: content.value.nav.contacts,
  },
]);

const countries = ["kz", "ru", "by", "am", "kg"];
</script>

<template>
  <footer class="bg-secondary flex flex-col py-8">
    <!-- Main footer -->
    <div
      class="grid grid-cols-1 border-b border-white/10 pb-8 sm:pb-10 md:grid-cols-2 lg:grid-cols-[1fr_0.55fr_0.75fr] gap-section"
    >
      <!-- Brand -->
      <div class="flex flex-col items-start gap-4 sm:gap-5">
        <NuxtLink
          :to="localePath('/')"
          class="inline-flex rounded-md"
          :aria-label="`Alset Certification — ${content.nav.home}`"
        >
          <img
            :src="assetPath('/logos/logo-white.png')"
            alt="Alset Certification"
            class="h-12 w-auto object-contain"
          />
        </NuxtLink>

        <p class="max-w-sm text-sm leading-relaxed text-white/75">
          {{ footer.description }}
        </p>

        <!-- EAEU coverage -->
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-2" aria-hidden="true">
            <Icon
              v-for="country in countries"
              :key="country"
              :name="`flag:${country}-4x3`"
              class="h-4 w-6 rounded-sm"
            />
          </div>

          <span class="text-xs text-white/75">
            {{ footer.coverage }}
          </span>
        </div>
      </div>

      <!-- Navigation -->
      <div class="flex flex-col gap-3 sm:gap-4">
        <h3 class="text-base font-semibold text-white">
          {{ footer.navigation }}
        </h3>

        <nav
          :aria-label="footer.navigation"
          class="flex flex-col items-start gap-2"
        >
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="group inline-flex items-center gap-2 text-sm text-white/75 transition-colors duration-200 hover:text-white"
            exact-active-class="text-white font-medium"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
      </div>

      <!-- Contact CTA -->
      <div
        class="flex flex-col items-start gap-3 sm:gap-4 md:col-span-2 lg:col-span-1"
      >
        <h3 class="max-w-xs text-lg font-semibold leading-snug text-white">
          {{ footer.contactTitle }}
        </h3>

        <p class="max-w-xs text-sm leading-relaxed text-white/75">
          {{ footer.contactDescription }}
        </p>

        <NuxtLink
          :to="localePath('/contacts')"
          class="button btn-secondary group"
        >
          {{ footer.contactButton }}

          <Icon
            name="tabler:arrow-up-right"
            class="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </NuxtLink>
      </div>
    </div>

    <!-- Bottom footer -->
    <div
      class="flex flex-col items-start justify-between gap-3 pt-6 sm:flex-row sm:items-center sm:pt-7"
    >
      <p class="text-xs text-white/75">
        © {{ year }} Alset Certification.
        {{ footer.rights }}
      </p>

      <span class="text-xs font-medium tracking-widest text-white/75">
        ALSET CERTIFICATION
      </span>
    </div>
  </footer>
</template>
