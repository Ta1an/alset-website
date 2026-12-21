<script setup lang="ts">
const CONTACT_DETAILS = {
  phone: "+7 700 269 3035",
  whatsapp: "+7 700 269 3035",
  email: "t.alia@mail.ru",
};

type ServiceOption = {
  slug: string;
  title: string;
};

const content = useContent();

const contacts = computed(() => content.value.contacts.contactSection);

// Form state
const form = reactive({
  name: "",
  phone: "",
  service: "",
  message: "",
});

const formError = ref(false);

// Shared field styles
const fieldClass = `
  w-full min-w-0 min-h-12 rounded-xl
  border border-border bg-bg-light
  px-4 py-3 text-base text-navy
  placeholder:text-text-muted
  transition-colors duration-200
  focus:border-primary focus:outline-none
  focus:ring-2 focus:ring-primary/15
`;

// WhatsApp number
const whatsappNumber = computed(() => {
  const number = CONTACT_DETAILS.whatsapp.replace(/\D/g, "");

  return /^[1-9]\d{6,14}$/.test(number) ? number : "";
});

// Contact channels
const channels = computed(() =>
  [
    {
      id: "phone",
      icon: "tabler:phone",
      title: contacts.value.info.phone.title,
      description: contacts.value.info.phone.description,
      value: CONTACT_DETAILS.phone,
      href: CONTACT_DETAILS.phone
        ? `tel:${CONTACT_DETAILS.phone.replace(/[^\d+]/g, "")}`
        : "",
    },
    {
      id: "whatsapp",
      icon: "tabler:brand-whatsapp",
      title: contacts.value.info.whatsapp.title,
      description: contacts.value.info.whatsapp.description,
      value: CONTACT_DETAILS.whatsapp,
      href: whatsappNumber.value ? `https://wa.me/${whatsappNumber.value}` : "",
    },
    {
      id: "email",
      icon: "tabler:mail",
      title: contacts.value.info.email.title,
      description: contacts.value.info.email.description,
      value: CONTACT_DETAILS.email,
      href: CONTACT_DETAILS.email ? `mailto:${CONTACT_DETAILS.email}` : "",
    },
  ].filter((channel) => channel.value && channel.href),
);

// Service options
const services = computed<ServiceOption[]>(() => {
  const catalog: ServiceOption[] = content.value.services.catalog?.items ?? [];

  return [
    {
      slug: "sgr",
      title: contacts.value.form.registration,
    },

    ...catalog.filter((item) => item.slug !== "sgr"),

    {
      slug: "other",
      title: contacts.value.form.other,
    },
  ];
});

// Form submission
function submitForm() {
  formError.value = !form.name.trim();

  if (formError.value || !whatsappNumber.value) return;

  const labels = contacts.value.form;

  const selectedService = services.value.find(
    (item) => item.slug === form.service,
  );

  const details = [
    `${labels.name}: ${form.name.trim()}`,

    form.phone.trim() ? `${labels.phone}: ${form.phone.trim()}` : "",

    selectedService ? `${labels.service}: ${selectedService.title}` : "",

    form.message.trim() ? `${labels.message}: ${form.message.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const message = [labels.messageHeading, details].join("\n\n");

  const url =
    `https://wa.me/${whatsappNumber.value}` +
    `?text=${encodeURIComponent(message)}`;

  window.location.assign(url);
}
</script>

<template>
  <section
    class="grid grid-cols-1 items-start lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] section-gap"
  >
    <!-- Contact information -->
    <div class="flex min-w-0 flex-col content-gap">
      <!-- Heading -->
      <div class="flex flex-col gap-3">
        <h2>
          {{ contacts.info.title }}
        </h2>

        <p class="max-w-md">
          {{ contacts.info.subtitle }}
        </p>
      </div>

      <!-- Contact channels -->
      <div
        v-if="channels.length"
        class="flex flex-col divide-y divide-border border-y border-border"
      >
        <a
          v-for="channel in channels"
          :key="channel.id"
          :href="channel.href"
          :target="channel.id === 'whatsapp' ? '_blank' : undefined"
          :rel="channel.id === 'whatsapp' ? 'noopener noreferrer' : undefined"
          class="group flex items-center gap-3 sm:gap-4 py-5 sm:py-6"
        >
          <!-- Icon -->
          <div
            class="flex size-11 sm:size-12 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary transition-colors duration-300 group-hover:bg-primary/15"
          >
            <Icon
              :name="channel.icon"
              aria-hidden="true"
              class="size-5 sm:size-6"
            />
          </div>

          <!-- Contact details -->
          <div class="flex min-w-0 flex-1 flex-col gap-1">
            <span class="text-sm text-text-muted">
              {{ channel.title }}
            </span>

            <span class="font-medium text-secondary wrap-anywhere">
              {{ channel.value }}
            </span>

            <span class="text-sm text-text-muted">
              {{ channel.description }}
            </span>
          </div>

          <!-- Arrow -->
          <Icon
            name="tabler:arrow-up-right"
            aria-hidden="true"
            class="size-5 shrink-0 text-primary transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
        </a>
      </div>

      <p v-else class="text-sm text-text-muted">
        {{ contacts.info.unavailable }}
      </p>
    </div>

    <!-- Contact form -->
    <div class="card min-w-0 flex flex-col content-gap">
      <!-- Form heading -->
      <div class="flex flex-col gap-3">
        <h2>
          {{ contacts.form.title }}
        </h2>

        <p>
          {{ contacts.form.subtitle }}
        </p>
      </div>

      <form class="flex flex-col content-gap" @submit.prevent="submitForm">
        <!-- Name and phone -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <!-- Name -->
          <div class="flex flex-col gap-2">
            <label for="contact-name" class="text-sm font-medium text-navy">
              {{ contacts.form.name }}
              <span class="text-primary">*</span>
            </label>

            <input
              id="contact-name"
              v-model.trim="form.name"
              :class="fieldClass"
              :placeholder="contacts.form.namePlaceholder"
              :aria-invalid="formError"
              :aria-describedby="formError ? 'contact-error' : undefined"
              type="text"
              autocomplete="name"
              maxlength="100"
              required
              @input="formError = false"
            />

            <span
              v-if="formError"
              id="contact-error"
              role="alert"
              class="text-sm text-red-600"
            >
              {{ contacts.form.validationError }}
            </span>
          </div>

          <!-- Phone -->
          <div class="flex flex-col gap-2">
            <label for="contact-phone" class="text-sm font-medium text-navy">
              {{ contacts.form.phone }}

              <span class="text-xs font-normal text-text-muted">
                ({{ contacts.form.optional }})
              </span>
            </label>

            <input
              id="contact-phone"
              v-model.trim="form.phone"
              :class="fieldClass"
              :placeholder="contacts.form.phonePlaceholder"
              type="tel"
              autocomplete="tel"
              maxlength="32"
            />
          </div>
        </div>

        <!-- Service -->
        <div class="flex flex-col gap-2">
          <label for="contact-service" class="text-sm font-medium text-navy">
            {{ contacts.form.service }}
          </label>

          <div class="relative">
            <select
              id="contact-service"
              v-model="form.service"
              :class="fieldClass"
              class="cursor-pointer appearance-none pr-10"
            >
              <option value="">
                {{ contacts.form.servicePlaceholder }}
              </option>

              <option
                v-for="service in services"
                :key="service.slug"
                :value="service.slug"
              >
                {{ service.title }}
              </option>
            </select>

            <Icon
              name="tabler:chevron-down"
              aria-hidden="true"
              class="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-primary"
            />
          </div>
        </div>

        <!-- Message -->
        <div class="flex flex-col gap-2">
          <label for="contact-message" class="text-sm font-medium text-navy">
            {{ contacts.form.message }}
          </label>

          <textarea
            id="contact-message"
            v-model.trim="form.message"
            :class="fieldClass"
            :placeholder="contacts.form.messagePlaceholder"
            class="min-h-36 resize-y"
            rows="5"
            maxlength="2000"
          />
        </div>

        <!-- Submit -->
        <div class="flex flex-col gap-3">
          <button
            type="submit"
            :disabled="!whatsappNumber"
            aria-describedby="contact-form-note"
            class="button btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Icon
              name="tabler:brand-whatsapp"
              aria-hidden="true"
              class="size-5 shrink-0"
            />

            {{ contacts.form.submit }}

            <Icon
              name="tabler:arrow-up-right"
              aria-hidden="true"
              class="size-5 shrink-0"
            />
          </button>

          <p id="contact-form-note" class="text-center text-xs text-text-muted">
            {{
              whatsappNumber ? contacts.form.note : contacts.form.unavailable
            }}
          </p>
        </div>
      </form>
    </div>
  </section>
</template>
