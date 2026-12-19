export type Locale = "ru" | "en";

export const CONTENT: Record<Locale, any> = {
  ru: {
    common: {
      breadcrumbs: "Навигация по страницам",
      comingSoon: {
        eyebrow: "Скоро открытие",
        title: "Раздел находится",
        titleHighlight: "в разработке",
        homeBtn: "На главную",
        servicesBtn: "Наши услуги",
      },
    },

    nav: {
      home: "Главная",
      services: "Услуги",
      about: "О компании",
      cases: "Кейсы",
      articles: "Статьи",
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
            i: "tabler:messages",
            n: "1",
            t: "Первичная консультация",
            d: "Вы рассказываете о продукте и планах по его выводу на рынок. Мы изучаем исходную информацию и обсуждаем возможные требования.",
          },
          {
            i: "tabler:clipboard-search",
            n: "2",
            t: "Предварительный анализ",
            d: "Рассматриваем состав, назначение, сведения о производителе и имеющуюся документацию, чтобы определить дальнейшие действия.",
          },
          {
            i: "tabler:files",
            n: "3",
            t: "Подготовка документов",
            d: "Формируем перечень необходимых материалов и помогаем подготовить документацию для соответствующих этапов.",
          },
          {
            i: "tabler:flask",
            n: "4",
            t: "Испытания и необходимые процедуры",
            d: "При необходимости содействуем в организации лабораторных испытаний и прохождении предусмотренных процедур.",
          },
          {
            i: "tabler:shield-check",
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

        titleBefore: "Комплексное сопровождение",
        titleHighlight: "регистрации БАД",
        titleAfter: "в Казахстане",

        subtitle:
          "Помогаем производителям и импортёрам пройти путь от предварительного анализа продукции до оформления необходимых документов.",

        ctaBtn: "Получить консультацию",

        navigation: [
          {
            id: "featured",
            icon: "tabler:shield-check",
            title: "Государственная регистрация БАД",
            description: "Основное направление",
          },
          {
            id: "catalog",
            icon: "tabler:layers-intersect",
            title: "Дополнительные услуги",
            description: "Сопутствующие направления",
          },
        ],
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

      details: {
        sgr: {
          name: "Регистрация БАД",

          seo: {
            title:
              "Государственная регистрация БАД в Казахстане — Alset Certification",
            description:
              "Сопровождение государственной регистрации БАД в Казахстане. Консультации, анализ продукции, подготовка документации и организация лабораторных испытаний.",
          },

          hero: {
            eyebrow: "Основное направление",

            breadcrumbLabel: "Хлебные крошки",

            titleBefore: "Государственная регистрация",
            titleHighlight: "БАД в Казахстане",

            subtitle:
              "Сопровождаем производителей и импортёров на этапах государственной регистрации биологически активных добавок — от предварительного анализа продукции до получения результата.",

            btn: "Получить консультацию",

            visual: {
              icon: "tabler:file-certificate",
              label: "СГР",
              title: "Свидетельство о государственной регистрации",
              description: "Сопровождение процедуры регистрации продукции",
            },
          },

          overview: {
            eyebrow: "Об услуге",

            title: "Что такое государственная регистрация",
            titleHighlight: "БАД?",

            paragraphs: [
              "Государственная регистрация — обязательная процедура для биологически активных добавок к пище, направленная на подтверждение соответствия продукции установленным требованиям безопасности.",

              "Результатом успешного прохождения процедуры является свидетельство о государственной регистрации (СГР), сведения о котором вносятся в единый реестр ЕАЭС.",

              "Alset Certification помогает подготовиться к регистрации, организовать необходимые этапы и сопровождает взаимодействие в рамках процедуры.",
            ],

            note: {
              title: "Важно знать",
              description:
                "Регистрация БАД не является регистрацией лекарственного средства.",
            },

            facts: {
              icon: "tabler:file-certificate",
              title: "Ключевая информация",

              items: [
                {
                  id: "document",
                  label: "Документ",
                  value: "Свидетельство о государственной регистрации",
                },
                {
                  id: "procedure",
                  label: "Характер процедуры",
                  value: "Обязательная",
                },
                {
                  id: "category",
                  label: "Категория продукции",
                  value: "Биологически активные добавки к пище",
                },
                {
                  id: "registry",
                  label: "Реестр",
                  value: "Единый реестр СГР ЕАЭС",
                },
              ],
            },
          },

          includes: {
            eyebrow: "Что входит в услугу",

            title: "Комплексное сопровождение",
            titleHighlight: "на каждом этапе",

            subtitle:
              "Берём на себя согласованные задачи по подготовке продукции к государственной регистрации и сопровождению необходимых процедур.",

            items: [
              {
                id: "analysis",
                icon: "tabler:clipboard-search",

                title: "Предварительный анализ продукции",

                description:
                  "Изучаем особенности продукта, чтобы определить дальнейшие действия и необходимый объём работ.",

                featured: true,

                points: [
                  "Изучение состава и ингредиентов",
                  "Анализ назначения продукции",
                  "Проверка имеющейся документации",
                  "Определение дальнейших действий",
                ],
              },
              {
                id: "documents",
                icon: "tabler:files",

                title: "Подготовка документации",

                description:
                  "Помогаем сформировать, подготовить и проверить комплект необходимых документов для регистрации.",
              },
              {
                id: "label",
                icon: "tabler:tag",

                title: "Проверка маркировки",

                description:
                  "Анализируем информацию на упаковке и помогаем привести маркировку в соответствие с применимыми требованиями.",
              },
              {
                id: "lab",
                icon: "tabler:flask",

                title: "Лабораторные испытания",

                description:
                  "Содействуем в организации необходимых лабораторных исследований с привлечением партнёрских лабораторий.",
              },
              {
                id: "registration",
                icon: "tabler:shield-check",

                title: "Сопровождение регистрации",

                description:
                  "Координируем согласованные этапы процедуры и оказываем консультационную поддержку до получения результата.",
              },
            ],
          },

          documents: {
            eyebrow: "Необходимые документы",

            title: "Что необходимо подготовить",
            titleHighlight: "для регистрации БАД",

            subtitle:
              "Основные категории документов и сведений, которые могут потребоваться в процессе государственной регистрации продукции.",

            groups: [
              {
                id: "manufacturer",
                icon: "tabler:building-factory-2",
                title: "Сведения о производителе и заявителе",

                items: [
                  "Наименование и адрес производителя",
                  "Информация о заявителе",
                  "Документы, подтверждающие полномочия заявителя, при необходимости",
                ],
              },
              {
                id: "product",
                icon: "tabler:package",
                title: "Информация о продукции",

                items: [
                  "Наименование и форма выпуска продукции",
                  "Качественный и количественный состав",
                  "Назначение и рекомендации по применению",
                  "Срок годности и условия хранения",
                ],
              },
              {
                id: "technical",
                icon: "tabler:files",
                title: "Техническая документация",

                items: [
                  "Стандарты, спецификации или технические условия",
                  "Технологические инструкции",
                  "Документы изготовителя о качестве продукции",
                ],
              },
              {
                id: "label-testing",
                icon: "tabler:file-check",
                title: "Маркировка и лабораторные испытания",

                items: [
                  "Этикетка или макет упаковки",
                  "Инструкция по применению или рекомендации изготовителя",
                  "Протоколы лабораторных испытаний",
                  "Дополнительные материалы по безопасности продукции при необходимости",
                ],
              },
            ],

            assistance: {
              icon: "tabler:clipboard-list",

              title: "Не все документы готовы?",

              description:
                "Необязательно собирать весь комплект самостоятельно. Начните с имеющейся информации о продукте — поможем определить, какие материалы необходимо подготовить.",

              note: "Точный перечень документов определяется индивидуально с учётом особенностей продукции, её происхождения и применимых требований.",

              btn: "Уточнить перечень документов",
            },
          },

          process: {
            eyebrow: "Этапы сотрудничества",

            title: "От первого обращения",
            titleHighlight: "до результата",

            subtitle:
              "Последовательно сопровождаем каждый согласованный этап работы, помогая вам ориентироваться в процессе государственной регистрации.",

            steps: [
              {
                id: "consultation",
                icon: "tabler:messages",
                title: "Консультация",
                description:
                  "Знакомимся с вашей продукцией, обсуждаем задачи и изучаем предоставленную информацию.",
              },
              {
                id: "analysis",
                icon: "tabler:clipboard-search",
                title: "Анализ продукции",
                description:
                  "Изучаем состав, назначение и имеющуюся документацию, определяем дальнейшие действия.",
              },
              {
                id: "documents",
                icon: "tabler:files",
                title: "Подготовка документов",
                description:
                  "Помогаем сформировать и проверить комплект необходимых материалов.",
              },
              {
                id: "testing",
                icon: "tabler:flask",
                title: "Лабораторные испытания",
                description:
                  "Содействуем в организации необходимых исследований и прохождении соответствующих процедур.",
              },
              {
                id: "registration",
                icon: "tabler:shield-check",
                title: "Регистрация",
                description:
                  "Сопровождаем согласованные этапы государственной регистрации до получения результата.",
              },
            ],

            note: "Состав и последовательность этапов определяются индивидуально с учётом особенностей продукции, готовности документации и применимых требований.",
          },

          cta: {
            title: "Готовы начать регистрацию вашего БАД?",

            subtitle:
              "Расскажите нам о вашей продукции — поможем определить необходимые этапы и подготовиться к процедуре государственной регистрации.",

            btn: "Получить консультацию",
          },
        },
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

    about: {
      seo: {
        title: "О компании — Alset Certification",
        description:
          "Alset Certification — сопровождение государственной регистрации БАД в Казахстане. Наш подход, специализация и принципы работы.",
      },

      hero: {
        eyebrow: "Знакомство с компанией",
        breadcrumbLabel: "Хлебные крошки",

        titleBefore: "Профессиональный подход",
        titleHighlight: "к регистрации БАД",

        paragraphs: [
          "Alset Certification — компания, специализирующаяся на сопровождении государственной регистрации биологически активных добавок в Казахстане.",

          "Помогаем производителям и импортёрам разобраться в требованиях к продукции и подготовиться к необходимым процедурам.",
        ],

        principles: [
          {
            icon: "tabler:shield-check",
            title: "Профессиональный подход",
          },
          {
            icon: "tabler:clipboard-check",
            title: "Внимание к деталям",
          },
          {
            icon: "tabler:messages",
            title: "Открытая коммуникация",
          },
        ],
      },

      approach: {
        eyebrow: "Наш подход",

        title: "Сложные требования.",
        titleHighlight: "Понятные решения.",

        subtitle:
          "Мы стремимся сделать процесс регистрации продукции понятным для бизнеса, уделяя внимание особенностям каждого проекта.",

        items: [
          {
            id: "understanding",
            icon: "tabler:zoom-scan",

            title: "Понимание продукта",

            description:
              "Начинаем с изучения состава, назначения и особенностей продукции, чтобы определить подходящие дальнейшие действия.",
          },
          {
            id: "system",
            icon: "tabler:layers-intersect",

            title: "Системная работа",

            description:
              "Рассматриваем документацию и необходимые процедуры как взаимосвязанные части одного проекта.",
          },
          {
            id: "communication",
            icon: "tabler:messages",

            title: "Прозрачное взаимодействие",

            description:
              "Помогаем клиенту понимать дальнейшие действия и задачи на каждом этапе сотрудничества.",
          },
        ],
      },

      expertise: {
        eyebrow: "Наша специализация",

        title: "Компетенции в деталях.",
        titleHighlight: "Понимание целого.",

        subtitle:
          "Объединяем знания о продукции, документации и требованиях к её регистрации, чтобы комплексно подходить к каждому проекту.",

        btn: "Наши услуги",

        items: [
          {
            id: "composition",
            icon: "tabler:pill",

            title: "Составы БАД",

            description:
              "Анализ ингредиентов, назначения и характеристик биологически активных добавок.",
          },
          {
            id: "requirements",
            icon: "tabler:book",

            title: "Требования ЕАЭС",

            description:
              "Работа с применимыми требованиями к безопасности, маркировке и обращению продукции.",
          },
          {
            id: "documentation",
            icon: "tabler:files",

            title: "Техническая документация",

            description:
              "Подготовка и анализ документов, описывающих состав, производство и характеристики продукции.",
          },
          {
            id: "registration",
            icon: "tabler:shield-check",

            title: "Регистрационные процедуры",

            description:
              "Комплексное понимание этапов государственной регистрации и подготовки продукции к её прохождению.",
          },
        ],
      },

      cta: {
        title: "Давайте обсудим ваш проект",

        subtitle:
          "Расскажите нам о вашей продукции и задачах. Вместе определим дальнейшие шаги и подходящий формат сотрудничества.",

        btn: "Связаться с нами",
      },
    },

    cases: {
      comingSoon:
        "Мы готовим подборку реализованных проектов Alset Certification. В этом разделе вы сможете ознакомиться с результатами нашей работы.",
    },

    articles: {
      comingSoon:
        "Мы готовим полезные материалы о регистрации БАД, документации и требованиях к продукции. Совсем скоро они появятся здесь.",
    },

    contacts: {
      seo: {
        title: "Контакты — Alset Certification",
        description:
          "Свяжитесь с Alset Certification для консультации по государственной регистрации БАД в Казахстане. Работаем дистанционно.",
      },

      hero: {
        eyebrow: "Связаться с нами",
        breadcrumbLabel: "Хлебные крошки",

        titleBefore: "Давайте обсудим",
        titleHighlight: "ваш проект.",

        subtitle:
          "Расскажите нам о вашей продукции и задачах. Поможем определить дальнейшие шаги и подходящий формат сотрудничества.",

        availability: {
          icon: "tabler:world",
          text: "Работаем дистанционно",
        },
      },
      contactSection: {
        info: {
          title: "Контактные данные",

          subtitle: "Выберите удобный для вас способ связи.",

          phone: {
            title: "Телефон",
            description: "Позвонить нам",
          },

          whatsapp: {
            title: "WhatsApp",
            description: "Написать сообщение",
          },

          email: {
            title: "Email",
            description: "Отправить письмо",
          },

          unavailable: "Контактные данные уточняются.",
        },

        form: {
          title: "Расскажите о вашем проекте",

          subtitle: "Заполните форму, чтобы начать обсуждение вашей продукции.",

          name: "Ваше имя",
          namePlaceholder: "Введите ваше имя",

          phone: "Номер телефона",
          phonePlaceholder: "+7 (___) ___-__-__",

          service: "Интересующая услуга",
          servicePlaceholder: "Выберите услугу",

          registration: "Государственная регистрация БАД",
          other: "Другое / Не определился",

          message: "О вашей продукции",
          messagePlaceholder:
            "Расскажите немного о вашем продукте и задачах...",

          submit: "Продолжить в WhatsApp",

          optional: "Необязательно",

          note: "Откроется WhatsApp с подготовленным сообщением, которое вы сможете отправить самостоятельно.",

          unavailable: "Отправка через WhatsApp пока недоступна.",

          validationError: "Пожалуйста, укажите ваше имя.",

          messageHeading:
            "Здравствуйте! Хотелось бы получить консультацию Alset Certification.",
        },
      },
    },
  },

  en: {
    common: {
      breadcrumbs: "Breadcrumbs",
      comingSoon: {
        eyebrow: "Coming soon",
        title: "This section is",
        titleHighlight: "under development",
        homeBtn: "Back to home",
        servicesBtn: "Our services",
      },
    },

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
            i: "tabler:messages",
            n: "1",
            t: "Initial consultation",
            d: "You tell us about your product and plans for entering the market. We review the initial information and discuss possible requirements.",
          },
          {
            i: "tabler:clipboard-search",
            n: "2",
            t: "Preliminary review",
            d: "We review the ingredients, intended use, manufacturer information and available documents to identify the next steps.",
          },
          {
            i: "tabler:files",
            n: "3",
            t: "Document preparation",
            d: "We identify the required materials and help prepare documentation for the relevant stages.",
          },
          {
            i: "tabler:flask",
            n: "4",
            t: "Testing and required procedures",
            d: "Where necessary, we assist in arranging laboratory testing and completing the applicable procedures.",
          },
          {
            i: "tabler:shield-check",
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

        titleBefore: "Comprehensive support for",
        titleHighlight: "dietary supplement registration",
        titleAfter: "in Kazakhstan",

        subtitle:
          "We help manufacturers and importers navigate the process from preliminary product review to obtaining the required documentation.",

        ctaBtn: "Get a consultation",

        navigation: [
          {
            id: "featured",
            icon: "tabler:shield-check",
            title: "State registration of dietary supplements",
            description: "Our core service",
          },
          {
            id: "catalog",
            icon: "tabler:layers-intersect",
            title: "Additional services",
            description: "Related areas of support",
          },
        ],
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

      details: {
        sgr: {
          name: "Dietary supplement registration",

          seo: {
            title:
              "Dietary Supplement Registration in Kazakhstan — Alset Certification",
            description:
              "State registration support for dietary supplements in Kazakhstan. Consultations, product review, document preparation and laboratory testing assistance.",
          },

          hero: {
            eyebrow: "Our core service",

            breadcrumbLabel: "Breadcrumbs",

            titleBefore: "State registration of",
            titleHighlight: "dietary supplements in Kazakhstan",

            subtitle:
              "We support manufacturers and importers throughout the state registration process for dietary supplements, from preliminary product review to the outcome of the procedure.",

            btn: "Get a consultation",

            visual: {
              icon: "tabler:file-certificate",
              label: "SRC",
              title: "State Registration Certificate",
              description:
                "Support throughout the product registration process",
            },
          },

          overview: {
            eyebrow: "About the service",

            title: "What is the state registration of",
            titleHighlight: "dietary supplements?",

            paragraphs: [
              "State registration is a mandatory procedure for dietary supplements intended to confirm product compliance with applicable safety requirements.",

              "Upon successful completion of the procedure, a State Registration Certificate (SRC) is issued and its details are entered into the unified EAEU register.",

              "Alset Certification assists with registration preparation, coordination of the necessary stages and communication throughout the procedure.",
            ],

            note: {
              title: "Important to know",
              description:
                "Dietary supplement registration is not equivalent to medicinal product registration.",
            },

            facts: {
              icon: "tabler:file-certificate",
              title: "Key information",

              items: [
                {
                  id: "document",
                  label: "Document",
                  value: "State Registration Certificate",
                },
                {
                  id: "procedure",
                  label: "Type of procedure",
                  value: "Mandatory",
                },
                {
                  id: "category",
                  label: "Product category",
                  value: "Dietary supplements",
                },
                {
                  id: "registry",
                  label: "Register",
                  value: "Unified EAEU State Registration Certificate Register",
                },
              ],
            },
          },

          includes: {
            eyebrow: "What's included",

            title: "Comprehensive support",
            titleHighlight: "at every stage",

            subtitle:
              "We handle the agreed tasks involved in preparing your product for state registration and supporting the necessary procedures.",

            items: [
              {
                id: "analysis",
                icon: "tabler:clipboard-search",

                title: "Preliminary product review",

                description:
                  "We examine the characteristics of your product to identify the next steps and the required scope of work.",

                featured: true,

                points: [
                  "Review of composition and ingredients",
                  "Assessment of the intended product use",
                  "Review of available documentation",
                  "Identification of the next steps",
                ],
              },
              {
                id: "documents",
                icon: "tabler:files",

                title: "Document preparation",

                description:
                  "We help compile, prepare and review the documentation required for registration.",
              },
              {
                id: "label",
                icon: "tabler:tag",

                title: "Labelling review",

                description:
                  "We review product packaging information and assist in aligning labelling with applicable requirements.",
              },
              {
                id: "lab",
                icon: "tabler:flask",

                title: "Laboratory testing",

                description:
                  "We assist in arranging the necessary laboratory studies with the involvement of partner laboratories.",
              },
              {
                id: "registration",
                icon: "tabler:shield-check",

                title: "Registration support",

                description:
                  "We coordinate the agreed stages of the procedure and provide consultation support through to its outcome.",
              },
            ],
          },

          documents: {
            eyebrow: "Required documentation",

            title: "What you need to prepare for",
            titleHighlight: "dietary supplement registration",

            subtitle:
              "The main categories of documents and information that may be required during the state registration process.",

            groups: [
              {
                id: "manufacturer",
                icon: "tabler:building-factory-2",
                title: "Manufacturer and applicant information",

                items: [
                  "Manufacturer's name and address",
                  "Applicant information",
                  "Documents confirming the applicant's authorisation, where required",
                ],
              },
              {
                id: "product",
                icon: "tabler:package",
                title: "Product information",

                items: [
                  "Product name and dosage form",
                  "Qualitative and quantitative composition",
                  "Intended use and recommendations for use",
                  "Shelf life and storage conditions",
                ],
              },
              {
                id: "technical",
                icon: "tabler:files",
                title: "Technical documentation",

                items: [
                  "Standards, specifications or technical requirements",
                  "Manufacturing instructions",
                  "Manufacturer's product quality documents",
                ],
              },
              {
                id: "label-testing",
                icon: "tabler:file-check",
                title: "Labelling and laboratory testing",

                items: [
                  "Product label or packaging artwork",
                  "Instructions for use or manufacturer's recommendations",
                  "Laboratory test reports",
                  "Additional product safety documentation, where required",
                ],
              },
            ],

            assistance: {
              icon: "tabler:clipboard-list",

              title: "Missing some documents?",

              description:
                "You do not need to prepare the entire set of documents on your own. Start with the product information you already have, and we will help identify the materials you need to prepare.",

              note: "The exact list of documents is determined individually based on the product's characteristics, origin and applicable requirements.",

              btn: "Discuss documentation requirements",
            },
          },

          process: {
            eyebrow: "Our process",

            title: "From your first enquiry",
            titleHighlight: "to the outcome",

            subtitle:
              "We provide structured support throughout each agreed stage, helping you navigate the state registration process.",

            steps: [
              {
                id: "consultation",
                icon: "tabler:messages",
                title: "Consultation",
                description:
                  "We learn about your product, discuss your objectives and review the information provided.",
              },
              {
                id: "analysis",
                icon: "tabler:clipboard-search",
                title: "Product review",
                description:
                  "We review the ingredients, intended use and available documentation to identify the next steps.",
              },
              {
                id: "documents",
                icon: "tabler:files",
                title: "Document preparation",
                description:
                  "We help compile and review the required set of documents.",
              },
              {
                id: "testing",
                icon: "tabler:flask",
                title: "Laboratory testing",
                description:
                  "We assist in arranging the necessary laboratory studies and completing the applicable procedures.",
              },
              {
                id: "registration",
                icon: "tabler:shield-check",
                title: "Registration",
                description:
                  "We support the agreed stages of state registration through to the outcome of the procedure.",
              },
            ],

            note: "The scope and sequence of stages are determined individually based on the product's characteristics, documentation readiness and applicable requirements.",
          },

          faq: {
            eyebrow: "Questions and answers",

            title: "What you need to know about",
            titleHighlight: "dietary supplement registration",

            subtitle:
              "Answers to common questions about preparing products for state registration.",

            items: [
              {
                id: "preparation",
                question:
                  "How do I start preparing for dietary supplement registration?",
                answer:
                  "For an initial consultation, we recommend providing the product name, ingredients, intended use and manufacturer information. Based on these details, we can discuss the next steps.",
              },
              {
                id: "foreign-products",
                question:
                  "Can dietary supplements manufactured abroad be registered?",
                answer:
                  "We support the registration of products from international manufacturers. The specific procedure and required documentation are determined after a preliminary product review.",
              },
              {
                id: "incomplete-documents",
                question: "Can I contact you if some documents are missing?",
                answer:
                  "Yes, you can start with the product information you already have. We will help identify any additional documentation that needs to be prepared.",
              },
              {
                id: "ingredients",
                question:
                  "Can dietary supplement ingredients be reviewed in advance?",
                answer:
                  "A preliminary ingredient review helps identify potential restrictions and issues that should be considered when preparing the product for registration.",
              },
              {
                id: "duration",
                question: "How long does dietary supplement registration take?",
                answer:
                  "The timeline depends on the product's characteristics, documentation readiness, required testing and applicable procedures. Estimated timelines are discussed after a preliminary review.",
              },
              {
                id: "cost",
                question: "How much does registration support cost?",
                answer:
                  "The cost is determined individually based on the product's characteristics, scope of work and required services. Contact us for a preliminary estimate.",
              },
            ],
          },

          cta: {
            title: "Ready to start registering your dietary supplement?",

            subtitle:
              "Tell us about your product. We will help identify the necessary stages and prepare for the state registration procedure.",

            btn: "Get a consultation",
          },
        },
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

    about: {
      seo: {
        title: "About us — Alset Certification",
        description:
          "Alset Certification provides state registration support for dietary supplements in Kazakhstan. Discover our approach, expertise and working principles.",
      },

      hero: {
        eyebrow: "Get to know us",
        breadcrumbLabel: "Breadcrumbs",

        titleBefore: "A professional approach to",
        titleHighlight: "dietary supplement registration",

        paragraphs: [
          "Alset Certification specialises in supporting the state registration of dietary supplements in Kazakhstan.",

          "We help manufacturers and importers understand product requirements and prepare for the necessary procedures.",
        ],

        principles: [
          {
            icon: "tabler:shield-check",
            title: "Professional approach",
          },
          {
            icon: "tabler:clipboard-check",
            title: "Attention to detail",
          },
          {
            icon: "tabler:messages",
            title: "Open communication",
          },
        ],
      },

      approach: {
        eyebrow: "Our approach",

        title: "Complex requirements.",
        titleHighlight: "Clear solutions.",

        subtitle:
          "We aim to make product registration understandable for businesses while paying attention to the specific requirements of every project.",

        items: [
          {
            id: "understanding",
            icon: "tabler:zoom-scan",

            title: "Understanding the product",

            description:
              "We begin by reviewing the product's composition, intended use and characteristics to identify appropriate next steps.",
          },
          {
            id: "system",
            icon: "tabler:layers-intersect",

            title: "A systematic approach",

            description:
              "We consider documentation and the necessary procedures as interconnected parts of a single project.",
          },
          {
            id: "communication",
            icon: "tabler:messages",

            title: "Transparent communication",

            description:
              "We help clients understand the next steps and tasks throughout each stage of our collaboration.",
          },
        ],
      },

      expertise: {
        eyebrow: "Our expertise",

        title: "Expertise in the details.",
        titleHighlight: "Understanding the bigger picture.",

        subtitle:
          "We combine knowledge of products, documentation and registration requirements to take a comprehensive approach to every project.",

        btn: "Explore our services",

        items: [
          {
            id: "composition",
            icon: "tabler:pill",

            title: "Dietary supplement composition",

            description:
              "Review of ingredients, intended use and characteristics of dietary supplements.",
          },
          {
            id: "requirements",
            icon: "tabler:book",

            title: "EAEU requirements",

            description:
              "Working with applicable product safety, labelling and market circulation requirements.",
          },
          {
            id: "documentation",
            icon: "tabler:files",

            title: "Technical documentation",

            description:
              "Preparation and review of documents describing product composition, manufacturing and characteristics.",
          },
          {
            id: "registration",
            icon: "tabler:shield-check",

            title: "Registration procedures",

            description:
              "A comprehensive understanding of state registration stages and the necessary product preparation.",
          },
        ],
      },

      cta: {
        title: "Let's discuss your project",

        subtitle:
          "Tell us about your products and objectives. Together, we will identify the next steps and the right approach to working together.",

        btn: "Contact us",
      },
    },

    cases: {
      comingSoon:
        "We are preparing a collection of Alset Certification projects. Here you will be able to explore the results of our work.",
    },

    articles: {
      comingSoon:
        "We are preparing useful materials on dietary supplement registration, documentation and product requirements. Stay tuned for updates.",
    },

    contacts: {
      seo: {
        title: "Contact us — Alset Certification",
        description:
          "Contact Alset Certification for a consultation on dietary supplement registration in Kazakhstan. We work remotely.",
      },

      hero: {
        eyebrow: "Get in touch",
        breadcrumbLabel: "Breadcrumbs",

        titleBefore: "Let's discuss",
        titleHighlight: "your project.",

        subtitle:
          "Tell us about your products and objectives. We will help identify the next steps and a suitable approach to working together.",

        availability: {
          icon: "tabler:world",
          text: "We work remotely",
        },
      },
      contactSection: {
        info: {
          title: "Contact details",

          subtitle: "Choose your preferred way to get in touch.",

          phone: {
            title: "Phone",
            description: "Give us a call",
          },

          whatsapp: {
            title: "WhatsApp",
            description: "Send us a message",
          },

          email: {
            title: "Email",
            description: "Send us an email",
          },

          unavailable: "Contact details are being updated.",
        },

        form: {
          title: "Tell us about your project",

          subtitle: "Complete the form to start discussing your product.",

          name: "Your name",
          namePlaceholder: "Enter your name",

          phone: "Phone number",
          phonePlaceholder: "Enter your phone number",

          service: "Service of interest",
          servicePlaceholder: "Select a service",

          registration: "State registration of dietary supplements",
          other: "Other / Not sure yet",

          message: "About your product",
          messagePlaceholder:
            "Tell us a little about your product and objectives...",

          submit: "Continue in WhatsApp",

          optional: "Optional",

          note: "WhatsApp will open with a prepared message that you can review and send yourself.",

          unavailable: "WhatsApp enquiries are currently unavailable.",

          validationError: "Please enter your name.",

          messageHeading:
            "Hello! I would like to request a consultation from Alset Certification.",
        },
      },
    },
  },
};

export function useContent() {
  const { locale } = useI18n();
  return computed(() => CONTENT[locale.value as Locale] ?? CONTENT.ru);
}
