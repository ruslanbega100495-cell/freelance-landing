export type Lang = "ru" | "en";

export const t = {
  ru: {
    nav: {
      expertise: "Экспертиза",
      process: "Процесс",
      why: "Почему я",
      portfolio: "Проекты",
      contact: "Контакт",
      cta: "Обсудить проект",
    },
    hero: {
      badge: "Открыт для новых проектов",
      budget: "Проекты от $500",
      name: "Yuldash Y.",
      nameRole: "Автоматизация · ИИ-агенты · Веб",
      title1: "Создаю системы,",
      title2: "которые работают",
      title3: "за вас",
      subtitle:
        "Разрабатываю веб-приложения, автоматизирую бизнес-процессы и строю ИИ-агентов, которые экономят время и деньги.",
      cta: "Обсудить проект",
      scroll: "Узнать больше",
    },
    expertise: {
      label: "Экспертиза",
      title: "Что я делаю",
      subtitle:
        "Фокус на решениях, которые реально ускоряют и упрощают работу бизнеса.",
      diagramLabel: "Пример типовой архитектуры ИИ-агентной системы",
      diagramCaption: "Пример типовой архитектуры",
      cards: [
        {
          title: "Веб-разработка",
          desc: "Современные сайты и веб-приложения на Next.js + TypeScript. Быстрые, SEO-дружелюбные, с хорошей архитектурой.",
          tags: ["Next.js", "React", "TypeScript", "Tailwind"],
        },
        {
          title: "Автоматизация процессов",
          desc: "Устраняю рутинные задачи через скрипты, API-интеграции и потоки данных. Экономит часы ручного труда каждую неделю.",
          tags: ["Python", "n8n", "Webhooks", "API"],
        },
        {
          title: "ИИ-агенты",
          desc: "Строю агентов на базе LLM, которые самостоятельно решают задачи: от анализа данных до генерации контента и поддержки клиентов.",
          tags: ["LangChain", "OpenAI", "Anthropic", "RAG"],
        },
        {
          title: "Серверная инфраструктура",
          desc: "Деплой, контейнеризация, CI/CD и мониторинг. Чтобы продукт работал стабильно и не падал в самый важный момент.",
          tags: ["Docker", "VPS", "GitHub Actions", "PostgreSQL"],
        },
      ],
    },
    process: {
      label: "Процесс",
      title: "Как я работаю",
      subtitle: "Без сюрпризов — чёткие шаги, прозрачная коммуникация.",
      steps: [
        {
          num: "01",
          title: "Обсуждение задачи",
          desc: "Разбираем вашу задачу, цели и ожидания. Задаю вопросы — чтобы понять суть, а не просто написать код по списку.",
        },
        {
          num: "02",
          title: "Прототип и план",
          desc: "Готовлю техническое предложение: стек, архитектуру, сроки и стоимость. Всё фиксируем до старта.",
        },
        {
          num: "03",
          title: "Разработка",
          desc: "Работаю итерациями с регулярными показами. Вы всегда знаете, что происходит — без недельного молчания.",
        },
        {
          num: "04",
          title: "Поддержка и доработка",
          desc: "После сдачи остаюсь на связи. Помогаю с вопросами, исправляю баги и развиваю продукт по мере роста.",
        },
      ],
    },
    why: {
      label: "Почему я",
      title: "Честно о себе",
      points: [
        {
          icon: "🎯",
          title: "Фокус на результате",
          desc: "Меня интересует не написание кода, а решение вашей бизнес-задачи. Предложу более простое решение, если оно лучше подходит.",
        },
        {
          icon: "💬",
          title: "Прозрачная коммуникация",
          desc: "Отвечаю в течение нескольких часов, предупреждаю заранее, если что-то меняется. Никаких исчезновений в процессе.",
        },
        {
          icon: "📦",
          title: "Чистая сдача",
          desc: "Исходный код, документация и доступы — всё передаётся вам. Без скрытых зависимостей от меня как исполнителя.",
        },
        {
          icon: "🔄",
          title: "Открыт новым проектам",
          desc: "Сейчас ищу интересные задачи в веб-разработке, автоматизации и ИИ. Готов начать в ближайшее время.",
        },
      ],
    },
    portfolio: {
      label: "Портфолио",
      title: "Избранные проекты",
      subtitle: "Несколько реальных работ — от автоматизации до клиентских сайтов.",
      cta: "GitHub",
      projects: [
        {
          title: "n8n Automation Hub",
          desc: "Библиотека рабочих процессов n8n и Python-скриптов для автоматизации бизнес-задач: обработка заказов, уведомления, синхронизация данных между сервисами.",
          tags: ["Python", "n8n", "Webhooks", "REST API"],
          repo: "n8n-automation-hub",
          color: "#6366f1",
        },
        {
          title: "Freelance Scanner Bot",
          desc: "Telegram-бот на TypeScript, который мониторит фриланс-платформы и присылает уведомления о новых подходящих заказах. Фильтрация по ключевым словам и бюджету.",
          tags: ["TypeScript", "Telegram Bot API", "Node.js"],
          repo: "scaner-bot",
          color: "#2dd4bf",
        },
        {
          title: "Delivery Logistics",
          desc: "Корпоративный сайт для транспортно-логистической компании: калькулятор доставки, форма заявки, карта покрытия. Сдан в эксплуатацию клиенту.",
          tags: ["HTML", "CSS", "JavaScript"],
          repo: "delivery-logistics",
          color: "#a78bfa",
        },
        {
          title: "Online School Platform",
          desc: "Лендинг онлайн-школы с витриной курсов, расписанием и формой записи. Адаптивный дизайн, оптимизирован под конверсию.",
          tags: ["HTML", "CSS", "JavaScript"],
          repo: "online-school",
          color: "#f59e0b",
        },
        {
          title: "Freelancer Portfolio Site",
          desc: "Этот самый сайт — один HTML-файл с liquid cursor reveal, анимированным загрузчиком, адаптивной сеткой и плавным скроллом. Никакого билда, никаких зависимостей.",
          tags: ["HTML", "CSS", "Vanilla JS", "Lenis"],
          repo: "yuldash-portfolio",
          color: "#2dd4bf",
        },
      ],
    },
    contact: {
      label: "Контакт",
      title: "Обсудим проект?",
      subtitle:
        "Расскажите о задаче — отвечу в течение 24 часов и предложу как можно помочь.",
      form: {
        name: "Ваше имя",
        namePh: "Иван Иванов",
        contact: "Email или Telegram",
        contactPh: "ivan@example.com или @username",
        task: "Опишите задачу",
        taskPh:
          "Что нужно сделать, в какие сроки, какой бюджет...",
        submit: "Отправить заявку",
        dividerOr: "или",
        orTelegram: "Или напишите сразу в Telegram:",
        tgHandle: "@Stark1134",
        successTitle: "Спасибо за заявку!",
        successDesc: "Свяжусь с вами в течение 24 часов.",
      },
    },
    footer: {
      copy: "Открыт для сотрудничества",
      made: "Сделано с заботой о деталях",
    },
  },

  en: {
    nav: {
      expertise: "Expertise",
      process: "Process",
      why: "Why me",
      portfolio: "Projects",
      contact: "Contact",
      cta: "Discuss a project",
    },
    hero: {
      badge: "Open to new projects",
      budget: "Projects from $500",
      name: "Yuldash Y.",
      nameRole: "Automation · AI Agents · Web",
      title1: "I build systems",
      title2: "that work",
      title3: "for you",
      subtitle:
        "I develop web applications, automate business processes and build AI agents that save time and money.",
      cta: "Discuss a project",
      scroll: "Learn more",
    },
    expertise: {
      label: "Expertise",
      title: "What I do",
      subtitle:
        "Focused on solutions that genuinely speed up and simplify business operations.",
      diagramLabel: "Example AI agent system architecture",
      diagramCaption: "Example typical architecture",
      cards: [
        {
          title: "Web Development",
          desc: "Modern websites and web apps built on Next.js + TypeScript. Fast, SEO-friendly, with solid architecture.",
          tags: ["Next.js", "React", "TypeScript", "Tailwind"],
        },
        {
          title: "Process Automation",
          desc: "Eliminating repetitive tasks through scripts, API integrations and data flows. Saves hours of manual work every week.",
          tags: ["Python", "n8n", "Webhooks", "API"],
        },
        {
          title: "AI Agents",
          desc: "Building LLM-powered agents that autonomously handle tasks: from data analysis to content generation and customer support.",
          tags: ["LangChain", "OpenAI", "Anthropic", "RAG"],
        },
        {
          title: "Server Infrastructure",
          desc: "Deployment, containerization, CI/CD and monitoring. So your product runs reliably and doesn't crash at the worst moment.",
          tags: ["Docker", "VPS", "GitHub Actions", "PostgreSQL"],
        },
      ],
    },
    process: {
      label: "Process",
      title: "How I work",
      subtitle: "No surprises — clear steps, transparent communication.",
      steps: [
        {
          num: "01",
          title: "Task discussion",
          desc: "We break down your task, goals and expectations. I ask questions to understand the essence, not just write code from a list.",
        },
        {
          num: "02",
          title: "Prototype & plan",
          desc: "I prepare a technical proposal: stack, architecture, timeline and cost. Everything is agreed before we start.",
        },
        {
          num: "03",
          title: "Development",
          desc: "I work in iterations with regular demos. You always know what's happening — no week-long silences.",
        },
        {
          num: "04",
          title: "Support & iteration",
          desc: "After delivery I stay in touch. I help with questions, fix bugs and evolve the product as it grows.",
        },
      ],
    },
    why: {
      label: "Why me",
      title: "Honestly about myself",
      points: [
        {
          icon: "🎯",
          title: "Results-focused",
          desc: "I'm interested in solving your business problem, not just writing code. I'll suggest a simpler solution if it fits better.",
        },
        {
          icon: "💬",
          title: "Transparent communication",
          desc: "I respond within hours and give advance notice when things change. No disappearing acts mid-project.",
        },
        {
          icon: "📦",
          title: "Clean handoff",
          desc: "Source code, documentation and access credentials — everything is transferred to you. No hidden dependency on me.",
        },
        {
          icon: "🔄",
          title: "Open to new projects",
          desc: "Currently looking for interesting tasks in web development, automation and AI. Ready to start soon.",
        },
      ],
    },
    portfolio: {
      label: "Portfolio",
      title: "Selected Projects",
      subtitle: "A few real projects — from automation to client websites.",
      cta: "GitHub",
      projects: [
        {
          title: "n8n Automation Hub",
          desc: "A library of n8n workflows and Python scripts for automating business tasks: order processing, notifications, and data sync between services.",
          tags: ["Python", "n8n", "Webhooks", "REST API"],
          repo: "n8n-automation-hub",
          color: "#6366f1",
        },
        {
          title: "Freelance Scanner Bot",
          desc: "A TypeScript Telegram bot that monitors freelance platforms and sends notifications about new matching orders. Filters by keywords and budget.",
          tags: ["TypeScript", "Telegram Bot API", "Node.js"],
          repo: "scaner-bot",
          color: "#2dd4bf",
        },
        {
          title: "Delivery Logistics",
          desc: "Corporate website for a transport & logistics company: delivery calculator, order form, coverage map. Delivered and live for the client.",
          tags: ["HTML", "CSS", "JavaScript"],
          repo: "delivery-logistics",
          color: "#a78bfa",
        },
        {
          title: "Online School Platform",
          desc: "Landing page for an online school with course catalog, schedule and enrollment form. Responsive design, optimised for conversion.",
          tags: ["HTML", "CSS", "JavaScript"],
          repo: "online-school",
          color: "#f59e0b",
        },
        {
          title: "Freelancer Portfolio Site",
          desc: "This very site — a single HTML file with liquid cursor reveal, animated loader, adaptive grid and smooth scroll. No build step, no dependencies.",
          tags: ["HTML", "CSS", "Vanilla JS", "Lenis"],
          repo: "yuldash-portfolio",
          color: "#2dd4bf",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Let's discuss a project?",
      subtitle:
        "Tell me about your task — I'll respond within 24 hours and suggest how I can help.",
      form: {
        name: "Your name",
        namePh: "John Smith",
        contact: "Email or Telegram",
        contactPh: "john@example.com or @username",
        task: "Describe the task",
        taskPh: "What needs to be done, timeline, budget...",
        submit: "Send request",
        dividerOr: "or",
        orTelegram: "Or write directly on Telegram:",
        tgHandle: "@Stark1134",
        successTitle: "Thanks for reaching out!",
        successDesc: "I'll get back to you within 24 hours.",
      },
    },
    footer: {
      copy: "Open for collaboration",
      made: "Made with attention to detail",
    },
  },
} as const;

export type Translations = typeof t.ru;
