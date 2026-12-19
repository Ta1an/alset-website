<script setup lang="ts">
const localePath = useLocalePath();
const content = useContent();

const links = computed(() => [
  { to: localePath("/"), label: content.value.nav.home },
  { to: localePath("/registration"), label: content.value.nav.registration },
  { to: localePath("/about"), label: content.value.nav.about },
  { to: localePath("/services"), label: content.value.nav.services },
  { to: localePath("/how-it-works"), label: content.value.nav.how },
  { to: localePath("/contacts"), label: content.value.nav.contacts },
]);
</script>

<template>
  <footer
    class="bg-secondary shadow-s flex flex-col py-8"
  >
    <!-- Main footer -->
    <div
      class="grid grid-cols-1 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-[1fr_0.5fr_0.5fr] section-gap"
    >
      <!-- Brand -->
      <div class="flex flex-col gap-3 sm:gap-4">
        <NuxtLink
          :to="localePath('/')"
          class="inline-flex rounded-md"
          :aria-label="content.nav.home"
        >
          <img
            src="/logos/logo-white.png"
            alt="Alset Certification"
            class="h-12 w-auto object-contain"
          />
        </NuxtLink>

        <p class="max-w-sm text-sm leading-relaxed text-text-light-muted">
          {{ content.footer.description }}
        </p>
      </div>

      <!-- Navigation -->
      <div class="flex flex-col gap-3 sm:gap-4">
        <h4 class="text-white">
          {{ content.footer.navigation }}
        </h4>

        <nav aria-label="Footer" class="flex flex-col items-start gap-1 sm:gap-2">
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="text-text-light-muted hover:text-text-muted transition-colors"
            >{{ link.label }}</NuxtLink
          >
        </nav>
      </div>

      <!-- Contact CTA -->
      <div class="flex flex-col gap-3 sm:gap-4">
        <h3 class="max-w-xs text-lg font-semibold leading-snug text-white">
          {{ content.footer.contactTitle }}
        </h3>

        <p class="max-w-xs text-sm leading-relaxed text-text-light-muted">
          {{ content.home.cta.subtitle }}
        </p>

        <NuxtLink
          :to="localePath('/contacts')"
          class="button btn-secondary"
        >
          {{ content.footer.contactButton }}

          <Icon
            name="tabler:arrow-up-right"
            class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </NuxtLink>
      </div>
    </div>

    <!-- Bottom footer -->
    <div
      class="flex flex-col items-start justify-between gap-3 sm:gap-4 pt-7 sm:flex-row sm:items-center"
    >
      <p class="m-0 text-[13px] text-text-light-muted">
        {{ content.footer.rights }}
      </p>

      <span class="text-xs font-medium tracking-wide text-text-light-muted">
        ALSET CERTIFICATION
      </span>
    </div>
  </footer>
</template>

<style scoped>
@reference '@/assets/css/main.css'
.footer-link {
  @apply text-sm text-[#AEC0DA] transition-colors duration-200;
}

.footer-link:hover {
  @apply text-white;
}
</style>
