<script setup lang="ts">
const localePath = useLocalePath();

const advantages = [
  {
    n: "01",
    icon: "tabler:clipboard-check",
    title: "Комплексное сопровождение",
    description:
      "От первичной консультации и анализа продукта до получения свидетельства о государственной регистрации.",
  },
  {
    n: "02",
    icon: "tabler:file-check",
    title: "Работа с документацией",
    description:
      "Помогаем подготовить и проверить документы, необходимые для прохождения процедуры регистрации.",
  },
  {
    n: "03",
    icon: "tabler:flask",
    title: "Организация испытаний",
    description:
      "Содействуем в организации необходимых лабораторных исследований с учётом особенностей продукции.",
  },
  {
    n: "04",
    icon: "tabler:messages",
    title: "Поддержка на каждом этапе",
    description:
      "Консультируем по возникающим вопросам и помогаем ориентироваться в процессе регистрации.",
  },
];
</script>

<template>
  <section class="relative isolate overflow-hidden">
    <!-- Background decoration -->
    <div
      class="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-(--accent-light)/60 blur-3xl"
    />

    <div
      class="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16"
    >
      <!-- Left content -->
      <div class="flex flex-col items-start">
        <SharedEyebrow text="Почему Alset Certification" />

        <h2 class="mb-6 max-w-xl">
          Регистрация БАД с профессиональным
          <span class="text-primary">сопровождением</span>
        </h2>

        <p class="mb-5 max-w-lg">
          Помогаем разобраться в требованиях, подготовить необходимые документы
          и пройти процедуру государственной регистрации с поддержкой на каждом
          этапе.
        </p>

        <NuxtLink
          :to="localePath('/contacts')"
          class="button btn-primary group"
        >
          Получить консультацию

          <Icon
            name="tabler:arrow-up-right"
            class="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </NuxtLink>

        <!-- Additional note -->
        <div class="mt-8 flex items-center gap-3">
          <div
            class="flex h-10 w-10 shrink-0 shadow-md items-center justify-center rounded-full bg-accent-light text-accent-hover"
          >
            <Icon name="tabler:shield-check" class="h-5 w-5" />
          </div>

          <p class="max-w-xs text-sm leading-relaxed text-text-muted">
            Сопровождение с учётом особенностей вашей продукции
          </p>
        </div>
      </div>

      <!-- Advantages grid -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <article
          v-for="(item, index) in advantages"
          :key="item.n"
          class="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-bg shadow-s p-6 transition-all duration-300 ease-out hover:border-accent-border hover:shadow-m sm:p-7"
          :class="index % 2 === 1 ? 'sm:translate-y-8' : ''"
        >
          <!-- Card header -->
          <div class="mb-8 flex items-center justify-between">
            <div
              class="flex h-12 w-12 items-center justify-center rounded-xl bg-bg-light shadow-md text-primary transition-all duration-300 group-hover:bg-accent group-hover:text-white"
            >
              <Icon :name="item.icon" class="h-6 w-6" />
            </div>

            <span
              class="text-sm font-semibold tracking-widest text-text-muted/70"
            >
              {{ item.n }}
            </span>
          </div>

          <!-- Card content -->
          <div class="flex flex-1 flex-col">
            <h3
              class="mb-3 text-lg font-semibold leading-snug text-navy transition-colors duration-300 group-hover:text-accent-hover"
            >
              {{ item.title }}
            </h3>

            <p class="text-sm leading-relaxed text-text-muted">
              {{ item.description }}
            </p>
          </div>

          <!-- Bottom accent -->
          <div
            class="mt-8 h-0.5 w-10 rounded-full bg-border transition-all duration-500 group-hover:w-full group-hover:bg-accent"
          />
        </article>
      </div>
    </div>
  </section>
</template>
