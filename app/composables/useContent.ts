export type Locale = "ru" | "en";

export const CONTENT: Record<Locale, any> = {
  ru: {
    nav: {
      home: "Главная",
      services: "Услуги",
      about: "О компании",
      cases: "Кейсы",
      articles: "Полезные материалы",
      contacts: "Контакты",
    },

    footer: {
      description:
        "Помогаем производителям и импортёрам пройти процедуру государственной регистрации БАД в Казахстане, а также оказываем сопутствующие услуги по подготовке документов и подтверждению соответствия продукции.",
      navigation: "Навигация",
      contactTitle: "Планируете зарегистрировать БАД?",
      contactButton: "Получить консультацию",
      rights: "© 2026 Alset Certification. Все права защищены.",
    },

    home: {
      hero: {
        eyebrow: "Регистрация БАД-ов в Казахстане",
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

        stats: [
          { n: "30+", l: "компаний получили нашу поддержку" },
          { n: "100+", l: "проведённых консультаций" },
          { n: "10", l: "партнёрских лабораторий" },
        ],
      },

      services: {
        eyebrow: "Чем мы помогаем",
        title: "Сопровождение регистрации БАД и не только",
        subtitle:
          "Помогаем производителям и импортёрам пройти необходимые процедуры для выхода продукции на рынок Казахстана — от регистрации БАД до оформления документов о соответствии.",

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
      },

      process: {
        eyebrow: "Как мы работаем",
        title: "Путь к регистрации БАД — шаг за шагом",
        subtitle:
          "Выстраиваем работу последовательно: изучаем продукт, определяем необходимые действия, помогаем подготовить документы и сопровождаем согласованные этапы процедуры.",

        ctaTitle: "Готовы обсудить регистрацию?",
        ctaSub:
          "Расскажите о продукте — подскажем, какую информацию подготовить для первого обращения.",
        ctaBtn: "Получить консультацию",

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
      },

      advantages: {
        eyebrow: "Почему Alset Certification",
        title: "Регистрация БАД с профессиональным",
        titleHighlight: "сопровождением",
        subtitle:
          "Помогаем разобраться в требованиях, подготовить необходимые документы и пройти процедуру государственной регистрации с поддержкой на каждом этапе.",
        ctaBtn: "Получить консультацию",
        note: "Сопровождение с учётом особенностей вашей продукции",

        advantages: [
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
        ],
      },

      cta: {
        title: "Планируете вывести БАД на рынок Казахстана?",
        subtitle:
          "Расскажите о продукте — обсудим возможные этапы регистрации и необходимые документы.",
        btn: "Получить консультацию",
      },
    },

    services: {
      hero: {
        eyebrow: "Наши услуги",
        title: "Профессиональное сопровождение регистрации БАД",
        subtitle:
          "Комплексные решения для производителей и импортёров биологически активных добавок. Сопровождаем на всех этапах — от анализа продукции до оформления необходимых документов.",
        ctaBtn: "Получить консультацию",
      },

      featured: {
        eyebrow: "Основное направление",
        title: "Государственная регистрация БАД в Казахстане",
        subtitle:
          "Комплексное сопровождение производителей и импортёров на этапах получения свидетельства о государственной регистрации биологически активных добавок.",

        btn: "Подробнее об услуге",
        includesTitle: "Что входит в сопровождение",

        items: [
          {
            icon: "tabler:clipboard-search",
            title: "Анализ продукции",
            description:
              "Изучение состава, назначения и имеющейся документации.",
          },
          {
            icon: "tabler:files",
            title: "Подготовка документов",
            description: "Формирование и проверка необходимых материалов.",
          },
          {
            icon: "tabler:flask",
            title: "Лабораторные испытания",
            description: "Содействие в организации необходимых исследований.",
          },
          {
            icon: "tabler:shield-check",
            title: "Сопровождение регистрации",
            description: "Поддержка на этапах получения СГР.",
          },
        ],
      },

      catalog: {
        eyebrow: "Дополнительные направления",
        title: "Комплекс решений для вашего бизнеса",
        subtitle:
          "Помогаем на отдельных этапах регистрации и оформления документов о соответствии продукции с учётом её особенностей.",

        btn: "Подробнее",

        items: [
          {
            slug: "consult",
            icon: "tabler:clipboard-search",
            title: "Консультации и анализ продукции",
            description:
              "Изучаем состав, назначение и исходную информацию о продукте, помогаем определить возможные требования и дальнейшие действия.",
          },
          {
            slug: "documents",
            icon: "tabler:files",
            title: "Подготовка документации",
            description:
              "Помогаем сформировать, подготовить и проверить пакет документов для прохождения необходимых процедур.",
          },
          {
            slug: "lab",
            icon: "tabler:flask",
            title: "Лабораторные испытания",
            description:
              "Содействуем в организации необходимых лабораторных исследований с привлечением партнёрских лабораторий.",
          },
          {
            slug: "declaration",
            icon: "tabler:file-check",
            title: "Декларирование соответствия",
            description:
              "Сопровождаем оформление деклараций соответствия для продукции, к которой применяются соответствующие требования.",
          },
          {
            slug: "cert",
            icon: "tabler:certificate",
            title: "Сертификация продукции",
            description:
              "Оказываем консультационную поддержку и сопровождаем оформление сертификатов соответствия.",
          },
          {
            slug: "label",
            icon: "tabler:tag",
            title: "Анализ и проверка маркировки",
            description:
              "Изучаем информацию на упаковке продукции и помогаем подготовить маркировку с учётом применимых требований.",
          },
        ],
      },

      clients: {
        eyebrow: "Для кого мы работаем",

        title: "Помогаем бизнесу выйти на рынок",
        titleHighlight: "Казахстана",

        subtitle:
          "Работаем с компаниями на разных этапах развития — от запуска первого продукта до расширения существующего ассортимента.",

        btn: "Обсудить ваш проект",

        items: [
          {
            icon: "tabler:building-factory-2",
            title: "Производители БАД",
            description:
              "Сопровождение регистрации новых продуктов и расширения существующего ассортимента.",
          },
          {
            icon: "tabler:truck",
            title: "Импортёры и дистрибьюторы",
            description:
              "Поддержка при выводе зарубежной продукции на рынок Казахстана и оформлении необходимых документов.",
          },
          {
            icon: "tabler:package",
            title: "Владельцы брендов",
            description:
              "Помощь при запуске и регистрации продукции под собственной торговой маркой.",
          },
          {
            icon: "tabler:briefcase",
            title: "Предприниматели",
            description:
              "Консультации и сопровождение на начальных этапах запуска продукта.",
          },
        ],
      },
      faq: {
        eyebrow: "Вопросы и ответы",
        title: "Ответы на",
        titleHighlight: "частые вопросы",
        subtitle:
          "Собрали ответы на основные вопросы о регистрации БАД, подготовке документации и наших услугах.",

        items: [
          {
            id: "start",
            question: "С чего начать регистрацию БАД?",
            answer:
              "Начните с консультации. Предоставьте информацию о продукции, её составе, назначении и производителе. Мы изучим исходные данные и поможем определить дальнейшие действия.",
          },
          {
            id: "documents",
            question: "Какие документы необходимо подготовить?",
            answer:
              "Перечень необходимых документов зависит от особенностей продукции, её состава и имеющейся документации. Мы поможем определить перечень материалов и подготовить их для соответствующих этапов.",
          },
          {
            id: "individual-service",
            question: "Можно ли обратиться за отдельной услугой?",
            answer:
              "Да, вы можете обратиться за консультацией, анализом продукции, подготовкой документации или сопровождением отдельных этапов регистрации.",
          },
          {
            id: "duration",
            question: "От чего зависит срок регистрации БАД?",
            answer:
              "Продолжительность процедуры зависит от особенностей продукции, готовности документации, необходимых лабораторных испытаний и прохождения предусмотренных процедур.",
          },
          {
            id: "cost",
            question: "Как узнать стоимость сопровождения?",
            answer:
              "Стоимость определяется индивидуально с учётом особенностей продукции, объёма необходимых работ и выбранных услуг. Для предварительной оценки свяжитесь с нами.",
          },
        ],
      },
      cta: {
        title: "Не знаете, с чего начать регистрацию БАД?",

        subtitle:
          "Расскажите нам о вашей продукции. Поможем определить необходимые действия и подобрать подходящие услуги.",

        btn: "Получить консультацию",
      },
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
      services: "Services",
      about: "About",
      cases: "Cases",
      articles: "Materials",
      contacts: "Contacts",
    },

    footer: {
      description:
        "We support manufacturers and importers with the state registration of dietary supplements in Kazakhstan, as well as related documentation and product conformity services.",
      navigation: "Navigation",
      contactTitle: "Planning to register a dietary supplement?",
      contactButton: "Get a consultation",
      rights: "© 2026 Alset Certification. All rights reserved.",
    },

    home: {
      hero: {
        eyebrow: "Dietary supplement registration in Kazakhstan",
        titleBefore:
          "We assist with the registration of dietary supplements in",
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

        stats: [
          { n: "30+", l: "companies supported" },
          { n: "100+", l: "consultations provided" },
          { n: "10", l: "partner laboratories" },
        ],
      },

      services: {
        eyebrow: "How we can help",
        title: "Dietary supplement registration and related services",
        subtitle:
          "We help manufacturers and importers navigate the procedures required to bring products to the Kazakhstan market — from dietary supplement registration to product conformity documentation.",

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
      },

      process: {
        eyebrow: "How we work",
        title: "The path to dietary supplement registration, step by step",
        subtitle:
          "We structure the process clearly: review the product, identify the necessary actions, help prepare documents and support the agreed stages.",

        ctaTitle: "Ready to discuss registration?",
        ctaSub:
          "Tell us about your product — we will advise you on what information to prepare for your initial enquiry.",
        ctaBtn: "Get a consultation",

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
      },

      advantages: {
        eyebrow: "Why Alset Certification",
        title: "Dietary supplement registration with professional",
        titleHighlight: "support",
        subtitle:
          "We help you understand the requirements, prepare the necessary documents and complete the state registration procedure with support at every stage.",
        ctaBtn: "Get a consultation",
        note: "Support tailored to the specifics of your product",

        advantages: [
          {
            n: "01",
            icon: "tabler:clipboard-check",
            title: "Comprehensive support",
            description:
              "From the initial consultation and product review to obtaining the State Registration Certificate.",
          },
          {
            n: "02",
            icon: "tabler:file-check",
            title: "Documentation support",
            description:
              "We help prepare and review the documents required for the registration procedure.",
          },
          {
            n: "03",
            icon: "tabler:flask",
            title: "Arranging laboratory testing",
            description:
              "We assist in arranging the necessary laboratory studies based on the specifics of your product.",
          },
          {
            n: "04",
            icon: "tabler:messages",
            title: "Support at every stage",
            description:
              "We answer questions as they arise and help you navigate the registration process.",
          },
        ],
      },

      cta: {
        title: "Planning to bring a dietary supplement to Kazakhstan?",
        subtitle:
          "Tell us about your product — we will discuss the possible registration stages and required documents.",
        btn: "Get a consultation",
      },
    },

    services: {
      hero: {
        eyebrow: "Our services",
        title: "Professional dietary supplement registration support",
        subtitle:
          "Comprehensive solutions for dietary supplement manufacturers and importers. We provide support at every stage, from product review to preparing the necessary documents.",
        ctaBtn: "Get a consultation",
      },

      featured: {
        eyebrow: "Our core service",
        title: "State registration of dietary supplements in Kazakhstan",
        subtitle:
          "Comprehensive support for manufacturers and importers throughout the process of obtaining a State Registration Certificate for dietary supplements.",

        btn: "Learn more",
        includesTitle: "What our support includes",

        items: [
          {
            icon: "tabler:clipboard-search",
            title: "Product review",
            description:
              "Review of ingredients, intended use and available documentation.",
          },
          {
            icon: "tabler:files",
            title: "Document preparation",
            description: "Preparation and review of the required materials.",
          },
          {
            icon: "tabler:flask",
            title: "Laboratory testing",
            description:
              "Assistance in arranging the necessary laboratory studies.",
          },
          {
            icon: "tabler:shield-check",
            title: "Registration support",
            description: "Support throughout the registration process.",
          },
        ],
      },

      catalog: {
        eyebrow: "Additional services",
        title: "Comprehensive solutions for your business",
        subtitle:
          "We provide support at individual stages of registration and product conformity documentation, taking into account the specific characteristics of your product.",

        btn: "Learn more",

        items: [
          {
            slug: "consult",
            icon: "tabler:clipboard-search",
            title: "Consultations and product review",
            description:
              "We review ingredients, intended use and available product information to help identify applicable requirements and next steps.",
          },
          {
            slug: "documents",
            icon: "tabler:files",
            title: "Document preparation",
            description:
              "We help compile, prepare and review the documentation required for the relevant procedures.",
          },
          {
            slug: "lab",
            icon: "tabler:flask",
            title: "Laboratory testing",
            description:
              "We assist in arranging the necessary laboratory studies with the involvement of partner laboratories.",
          },
          {
            slug: "declaration",
            icon: "tabler:file-check",
            title: "Declaration of conformity",
            description:
              "We support the preparation of declarations of conformity for products subject to the applicable requirements.",
          },
          {
            slug: "cert",
            icon: "tabler:certificate",
            title: "Product certification",
            description:
              "We provide consultations and support throughout the process of obtaining certificates of conformity.",
          },
          {
            slug: "label",
            icon: "tabler:tag",
            title: "Labelling review",
            description:
              "We review product packaging information and assist in preparing labels in accordance with applicable requirements.",
          },
        ],
      },

      clients: {
        eyebrow: "Who we work with",

        title: "Helping businesses enter the market of",
        titleHighlight: "Kazakhstan",

        subtitle:
          "We work with businesses at different stages of development, from launching their first product to expanding their existing product range.",

        btn: "Discuss your project",

        items: [
          {
            icon: "tabler:building-factory-2",
            title: "Dietary supplement manufacturers",
            description:
              "Support with the registration of new products and the expansion of existing product ranges.",
          },
          {
            icon: "tabler:truck",
            title: "Importers and distributors",
            description:
              "Support with bringing international products to the Kazakhstan market and preparing the required documentation.",
          },
          {
            icon: "tabler:package",
            title: "Brand owners",
            description:
              "Assistance with launching and registering products under your own brand.",
          },
          {
            icon: "tabler:briefcase",
            title: "Entrepreneurs",
            description:
              "Consultations and support during the early stages of product launch.",
          },
        ],
      },
      faq: {
        eyebrow: "Questions and answers",
        title: "Answers to",
        titleHighlight: "frequently asked questions",
        subtitle:
          "Find answers to common questions about dietary supplement registration, document preparation and our services.",

        items: [
          {
            id: "start",
            question: "How do I start registering a dietary supplement?",
            answer:
              "Start with a consultation. Provide information about your product, its ingredients, intended use and manufacturer. We will review the available information and help identify the next steps.",
          },
          {
            id: "documents",
            question: "What documents do I need to prepare?",
            answer:
              "The required documentation depends on the product's characteristics, ingredients and available documents. We help identify and prepare the materials required for the relevant stages.",
          },
          {
            id: "individual-service",
            question: "Can I request an individual service?",
            answer:
              "Yes, you can request a consultation, product review, document preparation or support during individual stages of the registration process.",
          },
          {
            id: "duration",
            question: "What affects the registration timeline?",
            answer:
              "The duration depends on the product's characteristics, documentation readiness, required laboratory testing and completion of the applicable procedures.",
          },
          {
            id: "cost",
            question: "How can I find out the cost of your services?",
            answer:
              "The cost is determined individually based on the product's characteristics, the scope of work and the selected services. Contact us for a preliminary estimate.",
          },
        ],
      },
      cta: {
        title: "Not sure where to start with dietary supplement registration?",
        subtitle:
          "Tell us about your product. We will help identify the necessary steps and select the services that suit your needs.",
        btn: "Get a consultation",
      },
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
