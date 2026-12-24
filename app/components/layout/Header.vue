<script setup lang="ts">
import { motion, AnimatePresence } from "motion-v";
import { fadeDown } from "@/utils/motion";
import { useAssetPath } from "~/composables/useAssetPath";

const { locale } = useI18n();
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();
const assetPath = useAssetPath();

const route = useRoute();
const content = useContent();

const nav = computed(() => content.value.nav);

const isOpen = ref(false);

const headerRef = ref<HTMLElement | null>(null);
const menuButtonRef = ref<HTMLButtonElement | null>(null);

const languages = ["ru", "en"] as const;

const links = computed(() => [
  { to: localePath("/"), label: nav.value.home },
  { to: localePath("/services"), label: nav.value.services },
  { to: localePath("/about"), label: nav.value.about },
  { to: localePath("/cases"), label: nav.value.cases },
  { to: localePath("/articles"), label: nav.value.articles },
  { to: localePath("/contacts"), label: nav.value.contacts },
]);

const whatsappUrl = "https://wa.me/77002693035";

/* Menu controls */

function toggleMenu() {
  isOpen.value = !isOpen.value;
}

function closeMenu() {
  isOpen.value = false;
}

/* Close on navigation */

watch(() => route.fullPath, closeMenu);
watch(locale, closeMenu);

/* Close on outside click */

function handleOutsideClick(event: PointerEvent) {
  if (
    isOpen.value &&
    event.target instanceof Node &&
    !headerRef.value?.contains(event.target)
  ) {
    closeMenu();
  }
}

/* Close on Escape */

function handleKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && isOpen.value) {
    closeMenu();
    menuButtonRef.value?.focus();
  }
}

/* Close on desktop */

let desktopMedia: MediaQueryList | undefined;

function handleBreakpointChange(event: MediaQueryListEvent) {
  if (event.matches) {
    closeMenu();
  }
}

/* Event listeners */

onMounted(() => {
  document.addEventListener("pointerdown", handleOutsideClick);
  document.addEventListener("keydown", handleKeydown);

  desktopMedia = window.matchMedia("(min-width: 64rem)");

  desktopMedia.addEventListener("change", handleBreakpointChange);
});

onBeforeUnmount(() => {
  document.removeEventListener("pointerdown", handleOutsideClick);
  document.removeEventListener("keydown", handleKeydown);

  desktopMedia?.removeEventListener("change", handleBreakpointChange);
});
</script>

<template>
  <header
    ref="headerRef"
    class="fixed inset-x-0 top-0 z-50 bg-neutral shadow-sm py-4 sm:py-5"
  >
    <div class="flex items-center justify-between gap-4">
      <!-- Logo -->
      <NuxtLink
        :to="localePath('/')"
        :aria-label="`Alset Certification — ${nav.home}`"
        class="shrink-0"
        @click="closeMenu"
      >
        <img
          :src="assetPath('/logos/logo.png')"
          alt="Alset Certification"
          class="block h-[clamp(2.25rem,2.5vw,5rem)]"
        />
      </NuxtLink>

      <!-- Desktop navigation -->
      <nav
        :aria-label="nav.aria"
        class="hidden items-center gap-4 lg:flex xl:gap-6"
      >
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="transition-colors hover:text-primary"
          active-class="text-primary"
          exact-active-class="text-primary"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <!-- Header actions -->
      <div class="flex shrink-0 items-center gap-2 sm:gap-4">
        <!-- Desktop language switcher -->
        <div
          role="group"
          :aria-label="nav.language"
          class="hidden overflow-hidden rounded-lg transition-shadow duration-300 inset-shadow-md lg:flex p-1 bg-surface"
        >
          <NuxtLink
            v-for="lang in languages"
            :key="lang"
            :to="switchLocalePath(lang)"
            class="py-1 px-2 text-sm rounded-md font-bold transition-colors duration-300"
            :class="
              locale === lang
                ? 'bg-primary text-white shadow-md'
                : 'text-muted hover:text-primary'
            "
          >
            {{ lang.toUpperCase() }}
          </NuxtLink>
        </div>

        <!-- WhatsApp -->
        <a
          :href="whatsappUrl"
          class="button btn-primary max-sm:size-10 max-sm:p-0"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
        >
          <Icon
            name="tabler:brand-whatsapp"
            class="size-5"
            aria-hidden="true"
          />

          <span class="hidden sm:inline"> WhatsApp </span>
        </a>

        <!-- Mobile menu toggle -->
        <button
          ref="menuButtonRef"
          type="button"
          :aria-label="isOpen ? nav.menuClose : nav.menuOpen"
          :aria-expanded="isOpen"
          :aria-controls="isOpen ? 'mobile-menu' : undefined"
          class="inline-flex size-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          :class="
            isOpen
              ? 'bg-primary text-white'
              : 'bg-primary/10 text-primary hover:bg-primary/20'
          "
          @click="toggleMenu"
        >
          <Icon
            :name="isOpen ? 'tabler:x' : 'tabler:menu-2'"
            class="size-6 transition-transform duration-300 motion-reduce:transition-none"
            :class="{ 'rotate-90': isOpen }"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <AnimatePresence :initial="false">
      <motion.nav
        v-if="isOpen"
        id="mobile-menu"
        key="mobile-menu"
        :variants="fadeDown"
        initial="hidden"
        animate="visible"
        exit="hidden"
        :transition="{ duration: 0.25, ease: 'easeOut' }"
        :aria-label="nav.aria"
        data-lenis-prevent
        class="absolute inset-x-3 top-full mt-2 flex max-h-[calc(100dvh-6rem)] flex-col gap-4 overflow-y-auto overscroll-contain rounded-outer border border-border bg-neutral p-4 shadow-lg sm:inset-x-6 sm:p-5 lg:hidden"
      >
        <!-- Navigation links -->
        <div class="flex flex-col gap-1">
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="group flex items-center justify-between gap-3 rounded-lg px-4 py-3 font-medium transition-colors duration-200 hover:bg-primary/5 hover:text-primary"
            active-class="bg-primary/10 text-primary"
            exact-active-class="bg-primary/10 text-primary"
            @click="closeMenu"
          >
            {{ link.label }}

            <Icon
              name="tabler:arrow-up-right"
              class="size-4 shrink-0 opacity-40 transition-all group-hover:opacity-100 group-hover:rotate-45"
              aria-hidden="true"
            />
          </NuxtLink>
        </div>

        <!-- Language switcher -->
        <div
          role="group"
          :aria-label="nav.language"
          class="grid grid-cols-2 gap-4 border-t border-border pt-4"
        >
          <NuxtLink
            v-for="lang in languages"
            :key="lang"
            :to="switchLocalePath(lang)"
            class="px-4 py-2.5 rounded-full text-center text-sm font-bold transition-all duration-200 hover:shadow-md"
            :class="
              locale === lang
                ? 'bg-primary text-white'
                : 'bg-light text-muted hover:text-primary'
            "
            @click="closeMenu"
          >
            {{ lang.toUpperCase() }}
          </NuxtLink>
        </div>
      </motion.nav>
    </AnimatePresence>
  </header>
</template>
