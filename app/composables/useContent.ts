export type Locale = "ru" | "en";

export const CONTENT: Record<Locale, any> = {
  ru: {
    nav: {
      home: "Главная",
      registration: "Регистрация БАД",
      services: "Услуги",
      about: "О компании",
      how: "Как это работает",
      faq: "FAQ",
      contacts: "Контакты",
    },

    cta: { whatsapp: "WhatsApp" },

    footer: {
      description:
        "Помогаем производителям и импортёрам пройти процедуру государственной регистрации БАД в Казахстане, а также оказываем сопутствующие услуги по подготовке документов и подтверждению соответствия продукции.",
      navigation: "Навигация",
      contactTitle: "Планируете зарегистрировать БАД?",
      contactButton: "Получить консультацию",
      rights: "© 2026 Alset Certification. Все права защищены.",
    },

    home: {
      eyebrow: "Регистрация биологически активных добавок в Казахстане",
      titleBefore: "Помогаем зарегистрировать БАД в",
      titleHighlight: "Казахстане",
      titleAfter: "",
      subtitle:
        "Сопровождаем регистрацию биологически активных добавок, помогаем с документацией и необходимыми испытаниями.",
      primary: "Получить консультацию",
      secondary: "Этапы регистрации",

      pillars: [
        {
          icon: "tabler:clipboard-search",
          title: "Анализируем",
          desc: "Изучаем информацию о продукте, составе и документации.",
        },
        {
          icon: "tabler:file-check",
          title: "Подготавливаем",
          desc: "Помогаем сформировать и проверить пакет необходимых документов.",
        },
        {
          icon: "tabler:headset",
          title: "Сопровождаем",
          desc: "Координируем процесс регистрации и взаимодействие на его этапах.",
        },
      ],

      ctaBar: {
        label: "Какой БАД вы планируете зарегистрировать?",
        placeholder: "Например: витаминный комплекс, пробиотик…",
        button: "Обсудить продукт",
      },

      stats: [
        { n: "30+", l: "компаний получили нашу поддержку" },
        { n: "100+", l: "проведённых консультаций" },
        { n: "10", l: "партнёрских лабораторий" },
      ],

      servicesButton: "Все услуги",

      servicesSection: {
        eyebrow: "Чем мы помогаем",
        title: "Сопровождение регистрации БАД и не только",
        subtitle:
          "Помогаем производителям и импортёрам пройти необходимые процедуры для выхода продукции на рынок Казахстана — от регистрации БАД до оформления документов о соответствии.",
      },

      services: [
        {
          icon: "tabler:shield-check",
          title: "Государственная регистрация БАД",
          d: "Сопровождаем процедуру получения СГР для биологически активных добавок, подлежащих государственной регистрации.",
        },
        {
          icon: "tabler:clipboard-search",
          title: "Консультации и анализ продукта",
          d: "Изучаем состав, назначение и исходную информацию о продукте, помогаем определить возможные требования и дальнейшие шаги.",
        },
        {
          icon: "tabler:file-text",
          title: "Подготовка документации",
          d: "Помогаем определить перечень необходимых документов, собрать и проверить материалы для соответствующих этапов.",
        },
        {
          icon: "tabler:flask",
          title: "Лабораторные испытания",
          d: "Организуем необходимые лабораторные исследования с привлечением партнёрских лабораторий.",
        },
        {
          icon: "tabler:file-check",
          title: "Декларации и сертификаты соответствия",
          d: "Сопровождаем оформление деклараций и сертификатов соответствия для продукции, к которой применяются соответствующие требования.",
        },
      ],

      ctaTitle: "Планируете вывести БАД на рынок Казахстана?",
      ctaSub:
        "Расскажите о продукте — обсудим возможные этапы регистрации и необходимые документы.",
      ctaBtn: "Получить консультацию",
    },

    registration: {
      eyebrow: "Основное направление",
      title: "Государственная регистрация БАД в Казахстане",
      intro:
        "Помогаем производителям и импортёрам разобраться в требованиях к биологически активным добавкам и сопровождаем процесс подготовки к государственной регистрации.",
      primary: "Обсудить регистрацию",
      secondary: "Посмотреть этапы",

      whatTitle: "Что такое свидетельство о государственной регистрации?",
      whatText:
        "Свидетельство о государственной регистрации (СГР) — документ, подтверждающий прохождение государственной регистрации продукции, для которой такая процедура предусмотрена требованиями ЕАЭС. Необходимость оформления СГР определяется с учётом назначения, состава и категории конкретного продукта.",

      whoTitle: "Кому может потребоваться регистрация?",
      whoText:
        "Процедура может быть актуальна для производителей, импортёров, владельцев брендов и компаний, планирующих поставлять биологически активные добавки на рынок Казахстана. Применимые требования необходимо определять отдельно для каждого продукта.",

      supportTitle: "Чем помогает Alset Certification",
      support: [
        {
          t: "Первичная оценка продукта",
          d: "Изучаем предоставленную информацию о БАД, его составе, назначении и документации.",
        },
        {
          t: "Подготовка документов",
          d: "Помогаем определить необходимый пакет документов и подготовить материалы для дальнейших этапов.",
        },
        {
          t: "Организация испытаний",
          d: "Содействуем в организации лабораторных испытаний, если они требуются для конкретной процедуры.",
        },
        {
          t: "Сопровождение процесса",
          d: "Консультируем по дальнейшим действиям и сопровождаем процесс на согласованных этапах.",
        },
      ],

      documentsTitle: "Какие документы могут понадобиться?",
      documentsIntro:
        "Состав пакета зависит от продукта, производителя и применимых требований. После первичного изучения информации мы поможем определить перечень документов для вашего случая.",
      documents: [
        "Информация о производителе и заявителе",
        "Сведения о составе и назначении продукта",
        "Документы и спецификации на продукцию",
        "Материалы по маркировке и упаковке",
        "Результаты исследований и испытаний, если они предусмотрены процедурой",
      ],

      noteTitle: "Важно учитывать",
      noteText:
        "Перечень документов, необходимость испытаний и порядок действий зависят от характеристик конкретного продукта и действующих требований. Поэтому до начала работ важно провести предварительную оценку БАД.",

      ctaTitle: "Хотите узнать, что потребуется для вашего продукта?",
      ctaSub:
        "Отправьте нам информацию о БАД — поможем сориентироваться в дальнейших шагах.",
      ctaBtn: "Получить консультацию",
    },

    about: {
      eyebrow: "О компании",
      title: "Специализируемся на сопровождении регистрации БАД в Казахстане",
      intro:
        "Alset Certification помогает производителям и импортёрам биологически активных добавок разобраться в требованиях к продукции и пройти необходимые этапы государственной регистрации. Мы сопровождаем клиентов в подготовке документации, организации лабораторных испытаний и решении сопутствующих задач по подтверждению соответствия продукции.",
      quote: {
        text: "Наша задача — сделать процесс подготовки и регистрации продукции понятным для клиента на каждом этапе.",
        name: "Алия Толеубекова",
        role: "Директор Alset Certification",
      },

      stats: [
        { n: "30+", l: "компаний" },
        { n: "100+", l: "консультаций" },
        { n: "10", l: "партнёрских лабораторий" },
      ],

      valuesTitle: "Наш подход к работе",
      values: [
        {
          t: "Профильная экспертиза",
          d: "Сосредоточены на вопросах регистрации БАД и требованиях, применимых к этой категории продукции.",
        },
        {
          t: "Комплексное сопровождение",
          d: "Помогаем с документацией, лабораторными испытаниями и другими согласованными этапами работы.",
        },
        {
          t: "Понятный процесс",
          d: "Объясняем последовательность действий, необходимые материалы и особенности процедуры до начала работ.",
        },
      ],

      ctaTitle: "Давайте обсудим ваш продукт",
      ctaSub:
        "Расскажите о БАД — поможем определить, с чего начать подготовку к регистрации.",
      ctaBtn: "Связаться с нами",
    },

    services: {
      eyebrow: "Услуги Alset Certification",
      title: "Сопровождение регистрации БАД и дополнительные услуги",
      subtitle:
        "Основное направление нашей работы — сопровождение государственной регистрации биологически активных добавок. Также помогаем с документацией, лабораторными испытаниями и отдельными процедурами подтверждения соответствия продукции.",

      services: [
        {
          t: "Государственная регистрация БАД",
          d: "Сопровождение процедуры получения свидетельства о государственной регистрации для продукции, подлежащей такой процедуре.",
        },
        {
          t: "Консультации по регистрации",
          d: "Разбираем особенности продукта, применимые требования и возможную последовательность действий.",
        },
        {
          t: "Подготовка и проверка документации",
          d: "Помогаем собрать, оформить и проверить документы и сведения о продукции.",
        },
        {
          t: "Лабораторные испытания",
          d: "Организуем проведение необходимых исследований с привлечением лабораторий-партнёров.",
        },
        {
          t: "Анализ состава и маркировки",
          d: "Помогаем проверить сведения о составе, назначении и маркировке продукта.",
        },
        {
          t: "Декларации соответствия",
          d: "Сопровождаем оформление деклараций соответствия для продукции, в отношении которой применяется данная форма подтверждения.",
        },
        {
          t: "Сертификаты соответствия",
          d: "Помогаем с оформлением сертификатов соответствия в случаях, когда сертификация предусмотрена требованиями к продукции.",
        },
      ],

      typesTitle: "Дополнительные направления",
      typesSub:
        "Помимо основного направления по регистрации БАД, компания оказывает услуги в области подтверждения соответствия продукции.",
      types: [
        {
          t: "Декларация соответствия",
          d: "Форма подтверждения соответствия, применяемая к продукции в соответствии с установленными требованиями.",
        },
        {
          t: "Сертификат соответствия",
          d: "Документ, подтверждающий соответствие продукции применимым требованиям в предусмотренных случаях.",
        },
        {
          t: "Лабораторные испытания",
          d: "Исследования продукции в лабораториях для получения необходимых результатов и протоколов испытаний.",
        },
      ],

      goodsTitle: "С какими продуктами мы работаем",
      goodsSub:
        "В первую очередь мы ориентированы на биологически активные добавки. Возможность оказания дополнительных услуг определяется категорией и характеристиками продукции.",
      goods: [
        "Биологически активные добавки",
        "Специализированная пищевая продукция",
        "Иная продукция, для которой применимы услуги по декларированию или сертификации",
      ],

      ctaTitle: "Не знаете, какая процедура нужна вашему продукту?",
      ctaSub:
        "Опишите продукт — поможем предварительно определить возможные требования и дальнейшие шаги.",
      ctaBtn: "Получить консультацию",
    },

    how: {
      eyebrow: "Как мы работаем",
      title: "Путь к регистрации БАД — шаг за шагом",
      subtitle:
        "Выстраиваем работу последовательно: изучаем продукт, определяем необходимые действия, помогаем подготовить документы и сопровождаем согласованные этапы процедуры.",

      steps: [
        {
          n: "1",
          t: "Первичная консультация",
          d: "Вы рассказываете о продукте и планах по его выводу на рынок. Мы изучаем исходную информацию и обсуждаем возможные требования.",
        },
        {
          n: "2",
          t: "Предварительный анализ",
          d: "Рассматриваем состав, назначение, сведения о производителе и имеющуюся документацию, чтобы определить дальнейшие действия.",
        },
        {
          n: "3",
          t: "Подготовка документов",
          d: "Формируем перечень необходимых материалов и помогаем подготовить документацию для соответствующих этапов.",
        },
        {
          n: "4",
          t: "Испытания и необходимые процедуры",
          d: "При необходимости содействуем в организации лабораторных испытаний и прохождении предусмотренных процедур.",
        },
        {
          n: "5",
          t: "Сопровождение регистрации",
          d: "Сопровождаем согласованные этапы процесса до получения результата по процедуре государственной регистрации.",
        },
      ],

      ctaTitle: "Готовы обсудить регистрацию?",
      ctaSub:
        "Расскажите о продукте — подскажем, какую информацию подготовить для первого обращения.",
      ctaBtn: "Получить консультацию",
    },

    faq: {
      eyebrow: "FAQ",
      title: "Частые вопросы о регистрации БАД",
      subtitle:
        "Собрали ответы на вопросы, которые могут возникнуть перед началом регистрации биологически активных добавок.",

      items: [
        {
          q: "Что такое СГР?",
          a: "Свидетельство о государственной регистрации — документ, подтверждающий государственную регистрацию продукции, для которой такая процедура предусмотрена требованиями ЕАЭС.",
        },
        {
          q: "Нужна ли государственная регистрация каждому БАД?",
          a: "Необходимость регистрации определяется с учётом категории, назначения и характеристик конкретного продукта. Для предварительной оценки важно изучить состав и информацию о продукции.",
        },
        {
          q: "Какие документы нужны для регистрации БАД?",
          a: "Перечень зависит от продукта, производителя и применимых требований. После изучения исходной информации можно определить, какие материалы потребуются в конкретном случае.",
        },
        {
          q: "Сколько времени занимает регистрация?",
          a: "Срок зависит от характеристик продукта, полноты документации, необходимости испытаний и прохождения предусмотренных процедур. Точные сроки можно обсуждать после предварительной оценки.",
        },
        {
          q: "Можно ли проверить состав и маркировку до подачи документов?",
          a: "Да. Alset Certification оказывает услуги по анализу состава и маркировки, чтобы заранее выявить вопросы, которые стоит проработать до следующих этапов.",
        },
        {
          q: "Помогаете ли вы с лабораторными испытаниями?",
          a: "Да. Компания помогает организовать лабораторные испытания с привлечением партнёрских лабораторий, когда такие исследования необходимы.",
        },
        {
          q: "Работаете ли вы с декларациями и сертификатами?",
          a: "Да. Помимо основного направления по регистрации БАД, Alset Certification оказывает услуги по оформлению деклараций и сертификатов соответствия для продукции, к которой применяются соответствующие требования.",
        },
      ],

      ctaTitle: "Не нашли ответ на свой вопрос?",
      ctaSub: "Опишите вашу ситуацию — мы поможем разобраться, с чего начать.",
      ctaBtn: "Задать вопрос",
    },

    contacts: {
      eyebrow: "Контакты",
      title: "Обсудим регистрацию вашего БАД?",
      intro:
        "Свяжитесь с Alset Certification — ответим на вопросы о регистрации, документах, лабораторных испытаниях и сопутствующих услугах.",
      phoneLabel: "Телефон",
      whatsappLabel: "WhatsApp",
      instaPlaceholder: "[ССЫЛКА НА INSTAGRAM]",
      formTitle: "Оставить заявку",

      form: {
        name: "Имя",
        namePh: "Как к вам обращаться",
        phone: "Телефон",
        category: "Тип обращения",
        message: "Сообщение",
        messagePh: "Укажите название продукта и кратко опишите ваш вопрос",
        submit: "Отправить заявку",
        sent: "Заявка отправлена — мы свяжемся с вами в ближайшее время.",
      },

      formCategories: [
        "Регистрация БАД / получение СГР",
        "Консультация по регистрации",
        "Подготовка и проверка документов",
        "Лабораторные испытания",
        "Анализ состава и маркировки",
        "Декларация соответствия",
        "Сертификат соответствия",
        "Другое",
      ],
    },
  },

  en: {
    nav: {
      home: "Home",
      registration: "Supplement Registration",
      services: "Services",
      about: "About",
      how: "How It Works",
      faq: "FAQ",
      contacts: "Contacts",
    },

    cta: { whatsapp: "WhatsApp" },

    footer: {
      description:
        "We support manufacturers and importers with the state registration of dietary supplements in Kazakhstan, as well as related documentation and product conformity services.",
      navigation: "Navigation",
      contactTitle: "Planning to register a dietary supplement?",
      contactButton: "Get a consultation",
      rights: "© 2026 Alset Certification. All rights reserved.",
    },

    home: {
      eyebrow: "Dietary supplement registration in Kazakhstan",
      titleBefore: "We assist with the registration of dietary supplements in",
      titleHighlight: "Kazakhstan",
      titleAfter: "",
      subtitle:
        "We provide support for the registration of dietary supplements, assisting with documentation and the necessary testing.",
      primary: "Get a consultation",
      secondary: "Registration process",

      pillars: [
        {
          icon: "tabler:clipboard-search",
          title: "We review",
          desc: "We examine product information, ingredients and available documentation.",
        },
        {
          icon: "tabler:file-check",
          title: "We prepare",
          desc: "We help compile and review the required set of documents.",
        },
        {
          icon: "tabler:headset",
          title: "We support",
          desc: "We coordinate the registration process and its agreed stages.",
        },
      ],

      ctaBar: {
        label: "What dietary supplement are you planning to register?",
        placeholder: "e.g. vitamin complex, probiotic…",
        button: "Discuss your product",
      },

      stats: [
        { n: "30+", l: "companies supported" },
        { n: "100+", l: "consultations provided" },
        { n: "10", l: "partner laboratories" },
      ],

      servicesButton: "All services",

      servicesSection: {
        eyebrow: "How we can help",
        title: "Dietary supplement registration and related services",
        subtitle:
          "We help manufacturers and importers navigate the procedures required to bring products to the Kazakhstan market — from dietary supplement registration to product conformity documentation.",
      },

      services: [
        {
          icon: "tabler:shield-check",
          title: "State Registration of Dietary Supplements",
          d: "We support the State Registration Certificate process for dietary supplements subject to state registration.",
        },
        {
          icon: "tabler:clipboard-search",
          title: "Consultations and Product Review",
          d: "We review product ingredients, intended use and available information to help identify applicable requirements and next steps.",
        },
        {
          icon: "tabler:file-text",
          title: "Document Preparation",
          d: "We help identify the required documents, compile the necessary materials and review them for the relevant stages.",
        },
        {
          icon: "tabler:flask",
          title: "Laboratory Testing",
          d: "We arrange the required laboratory studies with the involvement of partner laboratories.",
        },
        {
          icon: "tabler:file-check",
          title: "Declarations and Certificates of Conformity",
          d: "We support the preparation of declarations and certificates of conformity for products subject to the relevant requirements.",
        },
      ],

      ctaTitle: "Planning to bring a dietary supplement to Kazakhstan?",
      ctaSub:
        "Tell us about your product — we will discuss the possible registration stages and required documents.",
      ctaBtn: "Get a consultation",
    },

    registration: {
      eyebrow: "Our core focus",
      title: "State Registration of Dietary Supplements in Kazakhstan",
      intro:
        "We help manufacturers and importers understand the requirements for dietary supplements and support the preparation process for state registration.",
      primary: "Discuss registration",
      secondary: "View the process",

      whatTitle: "What is a State Registration Certificate?",
      whatText:
        "A State Registration Certificate (SRC) is a document confirming the state registration of products for which this procedure is required under EAEU rules. Whether an SRC is required depends on the product's intended use, ingredients and category.",

      whoTitle: "Who may need registration?",
      whoText:
        "The procedure may be relevant to manufacturers, importers, brand owners and businesses planning to supply dietary supplements to the Kazakhstan market. Applicable requirements should be determined separately for each product.",

      supportTitle: "How Alset Certification can help",
      support: [
        {
          t: "Initial product review",
          d: "We review the available information about the supplement, its ingredients, intended use and documentation.",
        },
        {
          t: "Document preparation",
          d: "We help identify the required documents and prepare materials for the relevant stages.",
        },
        {
          t: "Testing arrangements",
          d: "We assist in arranging laboratory testing when it is required for the specific procedure.",
        },
        {
          t: "Process support",
          d: "We advise on the next steps and support the agreed stages of the process.",
        },
      ],

      documentsTitle: "What documents may be required?",
      documentsIntro:
        "The document package depends on the product, manufacturer and applicable requirements. After an initial review, we can help identify the documents relevant to your case.",
      documents: [
        "Information about the manufacturer and applicant",
        "Product ingredients and intended-use information",
        "Product specifications and supporting documents",
        "Labelling and packaging materials",
        "Test and research results, where required by the procedure",
      ],

      noteTitle: "Please note",
      noteText:
        "The required documents, testing and procedure depend on the characteristics of the product and current requirements. An initial product review is therefore important before starting the process.",

      ctaTitle: "Would you like to know what your product needs?",
      ctaSub:
        "Send us the available information about your supplement — we will help you understand the next steps.",
      ctaBtn: "Get a consultation",
    },

    about: {
      eyebrow: "About us",
      title:
        "Focused on supporting dietary supplement registration in Kazakhstan",
      intro:
        "Alset Certification helps manufacturers and importers of dietary supplements understand product requirements and complete the necessary stages of state registration. We support clients with document preparation, laboratory testing arrangements and related product conformity matters.",
      quote: {
        text: "Our goal is to make the preparation and registration process clear to clients at every stage.",
        name: "Aliya Toleubekova",
        role: "Director, Alset Certification",
      },

      stats: [
        { n: "30+", l: "companies" },
        { n: "100+", l: "consultations" },
        { n: "10", l: "partner laboratories" },
      ],

      valuesTitle: "Our approach",
      values: [
        {
          t: "Relevant expertise",
          d: "We focus on dietary supplement registration and the requirements applicable to this product category.",
        },
        {
          t: "Comprehensive support",
          d: "We help with documentation, laboratory testing arrangements and other agreed stages of the process.",
        },
        {
          t: "A clear process",
          d: "We explain the steps, required materials and relevant aspects of the procedure before work begins.",
        },
      ],

      ctaTitle: "Let's discuss your product",
      ctaSub:
        "Tell us about your supplement — we will help you understand how to start preparing for registration.",
      ctaBtn: "Contact us",
    },

    services: {
      eyebrow: "Alset Certification services",
      title: "Dietary supplement registration support and related services",
      subtitle:
        "Our core focus is supporting the state registration of dietary supplements. We also assist with documentation, laboratory testing and relevant product conformity procedures.",

      services: [
        {
          t: "State Registration of Dietary Supplements",
          d: "Support with obtaining a State Registration Certificate for products subject to this procedure.",
        },
        {
          t: "Registration Consultations",
          d: "We review product details, applicable requirements and possible next steps.",
        },
        {
          t: "Document Preparation and Review",
          d: "We help compile, prepare and review product documents and information.",
        },
        {
          t: "Laboratory Testing",
          d: "We arrange required studies with the involvement of partner laboratories.",
        },
        {
          t: "Ingredients and Labelling Review",
          d: "We help review product ingredients, intended use and labelling information.",
        },
        {
          t: "Declarations of Conformity",
          d: "Support with declarations of conformity for products subject to this form of conformity assessment.",
        },
        {
          t: "Certificates of Conformity",
          d: "Assistance with conformity certificates where certification is required for the product.",
        },
      ],

      typesTitle: "Additional areas of support",
      typesSub:
        "Alongside our core dietary supplement registration focus, we provide services related to product conformity assessment.",
      types: [
        {
          t: "Declaration of Conformity",
          d: "A form of conformity assessment applied to products in accordance with the relevant requirements.",
        },
        {
          t: "Certificate of Conformity",
          d: "A document confirming that a product meets applicable requirements where this form of assessment is required.",
        },
        {
          t: "Laboratory Testing",
          d: "Product studies carried out by laboratories to obtain the required test results and reports.",
        },
      ],

      goodsTitle: "Products we work with",
      goodsSub:
        "Our primary focus is dietary supplements. The availability of additional services depends on the product category and its characteristics.",
      goods: [
        "Dietary supplements",
        "Specialized food products",
        "Other products eligible for declaration or certification services",
      ],

      ctaTitle: "Not sure which procedure applies to your product?",
      ctaSub:
        "Describe your product — we will help you identify possible requirements and next steps.",
      ctaBtn: "Get a consultation",
    },

    how: {
      eyebrow: "How we work",
      title: "The path to dietary supplement registration, step by step",
      subtitle:
        "We structure the process clearly: review the product, identify the necessary actions, help prepare documents and support the agreed stages.",

      steps: [
        {
          n: "1",
          t: "Initial consultation",
          d: "You tell us about your product and plans for entering the market. We review the initial information and discuss possible requirements.",
        },
        {
          n: "2",
          t: "Preliminary review",
          d: "We review the ingredients, intended use, manufacturer information and available documents to identify the next steps.",
        },
        {
          n: "3",
          t: "Document preparation",
          d: "We identify the required materials and help prepare documentation for the relevant stages.",
        },
        {
          n: "4",
          t: "Testing and required procedures",
          d: "Where necessary, we assist in arranging laboratory testing and completing the applicable procedures.",
        },
        {
          n: "5",
          t: "Registration support",
          d: "We support the agreed stages of the process through to the outcome of the state registration procedure.",
        },
      ],

      ctaTitle: "Ready to discuss registration?",
      ctaSub:
        "Tell us about your product — we will explain what information to prepare for the first consultation.",
      ctaBtn: "Get a consultation",
    },

    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions about dietary supplement registration",
      subtitle:
        "Answers to questions that may arise before starting the state registration process for dietary supplements.",

      items: [
        {
          q: "What is an SRC?",
          a: "A State Registration Certificate is a document confirming the state registration of products for which this procedure is required under EAEU rules.",
        },
        {
          q: "Does every dietary supplement require state registration?",
          a: "The need for registration depends on the category, intended use and characteristics of the specific product. Its ingredients and product information should be reviewed first.",
        },
        {
          q: "What documents are needed to register a dietary supplement?",
          a: "The list depends on the product, manufacturer and applicable requirements. The relevant documents can be identified after reviewing the initial information.",
        },
        {
          q: "How long does registration take?",
          a: "The timeline depends on the product, completeness of the documentation, required testing and applicable procedures. A more specific estimate can be discussed after an initial review.",
        },
        {
          q: "Can you review ingredients and labelling before submission?",
          a: "Yes. Alset Certification provides ingredient and labelling review services to help identify issues that may need attention before the next stages.",
        },
        {
          q: "Can you help arrange laboratory testing?",
          a: "Yes. We help arrange laboratory testing with partner laboratories when such studies are required.",
        },
        {
          q: "Do you work with declarations and certificates?",
          a: "Yes. In addition to our core focus on dietary supplement registration, Alset Certification provides declaration and conformity certificate services for products subject to the relevant requirements.",
        },
      ],

      ctaTitle: "Didn't find the answer you need?",
      ctaSub:
        "Tell us about your situation — we will help you understand where to start.",
      ctaBtn: "Ask a question",
    },

    contacts: {
      eyebrow: "Contacts",
      title: "Let's discuss your dietary supplement registration",
      intro:
        "Contact Alset Certification with questions about registration, documents, laboratory testing and related services.",
      phoneLabel: "Phone",
      whatsappLabel: "WhatsApp",
      instaPlaceholder: "[INSTAGRAM LINK]",
      formTitle: "Send a request",

      form: {
        name: "Name",
        namePh: "How should we address you",
        phone: "Phone",
        category: "Enquiry type",
        message: "Message",
        messagePh: "Enter the product name and briefly describe your question",
        submit: "Send request",
        sent: "Request sent — we'll be in touch shortly.",
      },

      formCategories: [
        "Dietary supplement registration / SRC",
        "Registration consultation",
        "Document preparation and review",
        "Laboratory testing",
        "Ingredients and labelling review",
        "Declaration of conformity",
        "Certificate of conformity",
        "Other",
      ],
    },
  },
};

export function useContent() {
  const { locale } = useI18n();
  return computed(() => CONTENT[locale.value as Locale] ?? CONTENT.ru);
}
