const config = {
  copyright: {
    name: {
      ru: "Александр Сенько",
      en: "Alexander Senko",
    },
    year: new Date().getFullYear(),
  },
  skills: [
    { name: "React", image: "/react-svgrepo-com.svg" },
    { name: "JavaScript", image: "/logo-js-svgrepo-com.svg" },
    { name: "TypeScript", image: "/logo-ts-svgrepo-com.svg" },
    { name: "Node.js", image: "/node-js-svgrepo-com.svg" },
    { name: "Redux", image: "/redux-svgrepo-com.svg" },
    { name: "Mobx", image: "/mobx-svgrepo-com.svg" },
    { name: "Zustand", image: "/zustand-original.svg" },
    { name: "HTML5", image: "/html5-svgrepo-com.svg" },
    { name: "CSS3", image: "/css3-svgrepo-com.svg" },
    { name: "Tailwind CSS", image: "tailwindcss-svgrepo-com.svg" },
    { name: "Styled Components", image: "/styled-components-svgrepo-com.svg" },
    { name: "Jest", image: "/jest-svgrepo-com.svg" },
    { name: "Feature Sliced Design", image: "/fsd-logo.svg" },
    { name: "Git", image: "/git-svgrepo-com.svg" },
    { name: "Figma", image: "/figma-svgrepo-com.svg" },
  ],
  projects: [
    {
      name: "https://www.gazprombank.ru/",
      title: "Банк ГПБ (АО)",
      description:
        "Проект автоматизированной системы управления процессом доставки банковских карт клиентам на дом." +
        " Основная цель — обеспечить удобный и быстрый способ получения банковской карты без необходимости посещения отделения банка.",
      title_en: "Gazprombank",
      description_en:
        "An automated system for managing the delivery of bank cards to customers’ homes. Its goal is to make receiving a card convenient and quick, without requiring a branch visit.",
      contribution: {
        ru: [
          "Перевёл интерфейс на Material UI: унифицировал компоненты и сократил время выполнения задач по разработке нового функционала на 30% за счёт готовых компонентов.",
          "Внедрил Sentry для мониторинга ошибок. За два месяца после внедрения доля багов, выявленных командой до обращений пользователей, выросла на 10%.",
          "Объединил проекты в монорепозиторий и настроил систему сборки и доставки с Vite, сократив подготовку и доставку версии с 6 часов до 1–2 часов.",
        ],
        en: [
          "Migrated the interface to Material UI, standardizing components and reducing task completion time for new feature development by 30% through ready-to-use components.",
          "Introduced Sentry for error monitoring. Within two months of implementation, the share of bugs identified by the team before users reported them increased by 10%.",
          "Consolidated projects into a monorepo and configured the build and delivery pipeline with Vite, reducing release preparation and delivery time from 6 hours to 1–2 hours.",
        ],
      },
      tags: ["React", "MobX", "TypeScript", "ArcGIS", "MUI"],
      github_repo: "",
      web_site: "https://www.gazprombank.ru/",
      image_url: "/gazprombank-project.png",
      image_alt: "Карта Газпромбанка и предложение кешбэка",
    },
    {
      name: "https://www.forsta.com/",
      title: "Effective reporting",
      title_ru: "Эффективная отчётность",
      description:
        "Всё необходимое для работы с отчётами — в одном месте. Платформа позволяет исследовать данные, анализировать показатели, быстро создавать диаграммы, формировать отчёты и хранить их вместе с сопутствующими документами.",
      contribution: {
        ru: [
          "Вошёл в инициативную группу по переводу приложения на TypeScript и участвовал в миграции кодовой базы. Это позволило выявлять ошибки типов на этапе сборки.",
          "Совместно с командой тестирования внедрял E2E-автотесты. В результате автоматизированными тестами покрыли более 80% кода.",
        ],
        en: [
          "Joined the initiative group migrating the application to TypeScript and contributed to the codebase migration, enabling type errors to be caught at build time.",
          "Worked closely with the QA team to introduce end-to-end automated tests. The resulting automated test suite covered more than 80% of the codebase.",
        ],
      },
      tags: ["React", "Redux+Saga", "TypeScript", "Recharts"],
      github_repo: "",
      web_site: "https://www.forsta.com/platform/effective-reporting/",
      image_url: "/effective-reporting.jpg",
      image_alt: "Платформа централизованной отчётности",
    },
    {
      name: "https://brightdata.com/",
      title: "Limitless web data infrastructure for AI & BI",
      title_ru: "Инфраструктура веб-данных для AI и BI",
      description:
        "Платформа для поиска, получения и обработки данных с публичных сайтов. Предоставляет структурированные данные в реальном времени или за прошлые периоды и подходит для моделей, конвейеров обработки и рабочих процессов любого масштаба.",
      contribution: {
        ru: [
          "Перевёл приложение на React 17, сделав интерфейс более отзывчивым.",
          "Внедрил Webpack и ленивую загрузку компонентов: ускорил открытие приложения и снизил нагрузку на серверы за счёт объединения файлов в бандлы.",
        ],
        en: [
          "Migrated the application to React 17, making the interface more responsive.",
          "Introduced Webpack and lazy-loaded components, improving application startup time and reducing server load by bundling files.",
        ],
      },
      tags: ["React", "JavaScript", "Node.js", "MongoDB"],
      github_repo: "",
      web_site: "https://brightdata.com/",
      image_url: "/data_for_ai_report_hero.png",
      image_alt: "Limitless web data infrastructure for AI & BI",
    },
  ],
  socials: {
    linkedin: "https://www.linkedin.com/in/alexander-senko-9a7b201a0/",
    vk: "https://vk.com/zenkdev",
    telegram: "https://t.me/zenkdev",
    github: "https://zenkdev.github.io/",
  },
};

export default config;
