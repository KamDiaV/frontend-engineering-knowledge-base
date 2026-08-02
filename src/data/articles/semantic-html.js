const semanticHtml = {
  slug: "semantic-html",

  category: {
    ru: "HTML",
    en: "HTML",
  },

  title: {
    ru: "Семантическая HTML-разметка",
    en: "Semantic HTML",
  },

  description: {
    ru: "Что такое семантическая разметка, зачем она нужна и как правильно выбирать HTML-элементы.",
    en: "What semantic HTML is, why it matters and how to choose HTML elements correctly.",
  },

  readingTime: {
    ru: "8 минут",
    en: "8 minutes",
  },

  sections: [
    {
      id: "definition",

      title: {
        ru: "Что такое семантическая HTML-разметка",
        en: "What is semantic HTML",
      },

      paragraphs: {
        ru: [
          "Семантическая HTML-разметка — это использование элементов в соответствии с их смыслом и назначением, а не только ради внешнего вида страницы.",
          "Например, для основной навигации используется элемент nav, для основного содержимого страницы — main, а для самостоятельного материала — article.",
        ],

        en: [
          "Semantic HTML means using elements according to their meaning rather than only for visual presentation.",
          "For example, use nav for navigation, main for the primary content and article for independent content.",
        ],
      },
    },

    {
      id: "benefits",

      title: {
        ru: "Зачем нужна семантика",
        en: "Why semantic HTML matters",
      },

      paragraphs: {
        ru: [
          "Семантическая разметка делает структуру документа понятной браузерам, поисковым системам и вспомогательным технологиям.",
        ],

        en: [
          "Semantic HTML makes the document structure understandable for browsers, search engines and assistive technologies.",
        ],
      },

      list: {
        ru: [
          "Улучшает доступность.",
          "Помогает SEO.",
          "Делает код понятнее.",
          "Упрощает поддержку.",
        ],

        en: [
          "Improves accessibility.",
          "Helps SEO.",
          "Makes code easier to read.",
          "Simplifies maintenance.",
        ],
      },
    },
  ],
};

export default semanticHtml;