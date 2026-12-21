<script setup lang="ts">
const localePath = useLocalePath();
const content = useContent();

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
  <footer class="bg-secondary shadow-s flex flex-col py-8">
    <!-- Main footer -->
    <div
      class="grid grid-cols-1 border-b border-white/10 pb-8 sm:pb-10 md:grid-cols-2 lg:grid-cols-[1fr_0.55fr_0.75fr] section-gap"
    >
      <!-- Brand -->
      <div class="flex flex-col items-start gap-4 sm:gap-5">
        <NuxtLink
          :to="localePath('/')"
          class="inline-flex rounded-md"
          :aria-label="`Alset Certification — ${content.nav.home}`"
        >
          <img
            src="/logos/logo-white.png"
            alt="Alset Certification"
            class="h-12 w-auto object-contain"
          />
        </NuxtLink>

        <p class="max-w-sm text-sm leading-relaxed text-text-light-muted">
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

          <span class="text-xs text-text-light-muted">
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
            class="group inline-flex items-center gap-2 text-sm text-text-light-muted transition-colors duration-200 hover:text-white"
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

        <p class="max-w-xs text-sm leading-relaxed text-text-light-muted">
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
      <p class="m-0 text-xs text-text-light-muted">
        © {{ year }} Alset Certification.
        {{ footer.rights }}
      </p>

      <span class="text-xs font-medium tracking-widest text-text-light-muted">
        ALSET CERTIFICATION
      </span>
    </div>
  </footer>
</template>
