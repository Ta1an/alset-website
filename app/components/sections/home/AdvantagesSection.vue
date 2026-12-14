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
  <section
    class="relative isolate overflow-hidden grid grid-cols-1 lg:grid-cols-2 lg:items-center"
  >
    <!-- Left content -->
    <div class="flex flex-col gap-6 items-start">
      <SharedEyebrow text="Почему Alset Certification" />

      <h2>
        Регистрация БАД с профессиональным
        <span class="text-primary">сопровождением</span>
      </h2>

      <p class="max-w-xl">
        Помогаем разобраться в требованиях, подготовить необходимые документы и
        пройти процедуру государственной регистрации с поддержкой на каждом
        этапе.
      </p>

      <NuxtLink :to="localePath('/contacts')" class="button btn-primary group">
        Получить консультацию

        <Icon
          name="tabler:arrow-up-right"
          class="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </NuxtLink>

      <!-- Additional note -->
      <div class="flex items-center gap-3">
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
        class="card flex flex-col gap-4"
        :class="index % 2 === 1 ? 'sm:translate-y-8' : ''"
      >
        <!-- Card header -->
        <div class="flex items-center justify-between">
          <div
            class="flex h-12 w-12 items-center justify-center rounded-xl bg-bg-light shadow-md text-primary transition-all duration-300 group-hover:bg-accent group-hover:text-white"
          >
            <Icon :name="item.icon" class="h-6 w-6" />
          </div>

          <span class="text-sm font-semibold tracking-widest text-text-muted">
            {{ item.n }}
          </span>
        </div>

        <!-- Card content -->
        <div class="flex flex-1 flex-col gap-2">
          <h3
            class="text-lg font-semibold leading-snug text-navy transition-colors duration-300 group-hover:text-accent-hover"
          >
            {{ item.title }}
          </h3>

          <p class="text-sm">
            {{ item.description }}
          </p>
        </div>

        <!-- Bottom accent -->
        <div class="h-0.5 w-10 rounded-full bg-border" />
      </article>
    </div>
  </section>
</template>
