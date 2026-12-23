export default {
  hero: {
    eyebrow: "Resources",

    titleBefore: "Knowledge for confident",
    titleHighlight: "EAEU market entry.",

    subtitle:
      "Explore dietary supplement registration, regulatory requirements, product composition and documentation preparation.",
  },

  catalog: {
    eyebrow: "Knowledge base",
    title: "Articles and resources",

    featuredLabel: "Featured article",

    demoLabel: "Demonstration content",

    demoNote:
      "This section is under development. The sample materials illustrate the future structure of our knowledge base.",

    empty: "There are no articles in this category yet.",

    filters: [
      { id: "all", title: "All resources" },
      { id: "registration", title: "Registration" },
      { id: "composition", title: "Product composition" },
      { id: "documents", title: "Documentation" },
      { id: "labelling", title: "Labelling" },
    ],

    items: [
      {
        id: "what-is-sgr",
        category: "registration",
        icon: "tabler:file-certificate",

        title:
          "What is a State Registration Certificate and why is it needed for dietary supplements?",

        description:
          "An introduction to the purpose of the State Registration Certificate and its role in entering the EAEU market.",

        featured: true,
      },
      {
        id: "supplement-composition",
        category: "composition",
        icon: "tabler:flask",

        title:
          "What to consider when assessing dietary supplement composition?",

        description:
          "An overview of ingredient assessment, active components, dosages and potential restrictions.",

        featured: false,
      },
      {
        id: "registration-documents",
        category: "documents",
        icon: "tabler:files",

        title: "How to prepare documents for dietary supplement registration?",

        description:
          "An overview of the information and materials used for preliminary product assessment and registration preparation.",

        featured: false,
      },
      {
        id: "supplement-labelling",
        category: "labelling",
        icon: "tabler:tag",

        title: "What to consider when preparing dietary supplement labels?",

        description:
          "An introduction to consumer packaging, product information and recommendations for use.",

        featured: false,
      },
      {
        id: "eaeu-registration",
        category: "registration",
        icon: "tabler:world",

        title:
          "Dietary supplement registration in Kazakhstan for the EAEU market",

        description:
          "Explore the specifics of state registration in Kazakhstan and its role in entering the EAEU market.",

        featured: false,
      },
    ],
  },

  cta: {
    eyebrow: "Professional consultation",

    title: "Have questions about dietary supplement registration?",

    subtitle:
      "Every product is different. Tell us about yours, and we will help identify applicable requirements and the next steps.",

    btn: "Get a consultation",
  },
};
