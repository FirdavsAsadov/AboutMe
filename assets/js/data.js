/* =========================================================
   Content & translations — UZ / RU / EN
   ========================================================= */

const I18N = {
  en: {
    nav: { about: "About", experience: "Experience", projects: "Projects", skills: "Skills", contact: "Contact", resume: "Resume" },
    hero: {
      badge: "Available for opportunities",
      greeting: "Hi, I'm",
      roleStatic: "Software Engineer",
      tagline: "I build reliable, high-performance backends with .NET — from government-scale microservices to banking CRM platforms.",
      ctaWork: "View my work",
      ctaContact: "Get in touch",
      fcBackend: "Backend", fcArch: "Architecture", fcCurrent: "Current"
    },
    roles: ["Backend Developer", ".NET Engineer", "CRM Developer", "Microservices Builder"],
    stats: { years: "Years experience", projects: "Projects delivered", companies: "Companies", team: "Teammates" },
    about: {
      tag: "01 — About", title: "A bit about me",
      p1: "I'm an enthusiastic Software Engineer with 2+ years of professional experience, on a mission to blend innovation with engineering craft.",
      p2: "My core strength is backend development with .NET — designing clean APIs, optimizing database access, and building microservice architectures that stay reliable under real, government-scale load.",
      p3: "I've shipped products across social welfare, sports administration and banking — currently developing the CRM platform at Agrobank on the Creatio low-code system.",
      location: "Location", role: "Role", focus: "Focus", langs: "Languages",
      h1Title: "Backend craft", h1Text: "ASP.NET Core, ADO.NET, EF Core & Dapper — clean, fast, testable APIs.",
      h2Title: "Scale", h2Text: "Worked on a 16-service microservices platform serving citizens nationwide.",
      h3Title: "Team player", h3Text: "Agile/Scrum collaboration in teams of 30+ engineers, PMs and analysts.",
      h4Title: "Performance", h4Text: "Query optimization, caching and proxy services for high-throughput systems."
    },
    exp: { tag: "02 — Experience", title: "Where I've worked" },
    proj: { tag: "03 — Projects", title: "Things I've built", sub: "A selection of products and platforms I've engineered." },
    skills: { tag: "04 — Skills", title: "My toolbox" },
    contact: {
      tag: "05 — Contact", title: "Let's work together",
      sub: "Open to backend & full-stack opportunities. Drop me a message — I usually reply within a day.",
      email: "Email", phone: "Phone", fName: "Name", fEmail: "Email", fMsg: "Message", send: "Send message",
      sent: "Thanks! Your message is ready in your email client."
    },
    footer: { built: "Built with care" },
    labels: { liveLabel: "Live", featured: "Featured" }
  },

  ru: {
    nav: { about: "Обо мне", experience: "Опыт", projects: "Проекты", skills: "Навыки", contact: "Контакты", resume: "Резюме" },
    hero: {
      badge: "Открыт к предложениям",
      greeting: "Привет, я",
      roleStatic: "Software Engineer",
      tagline: "Создаю надёжные и производительные бэкенды на .NET — от государственных микросервисов до банковских CRM-платформ.",
      ctaWork: "Мои работы",
      ctaContact: "Связаться",
      fcBackend: "Бэкенд", fcArch: "Архитектура", fcCurrent: "Сейчас"
    },
    roles: ["Backend-разработчик", ".NET инженер", "CRM-разработчик", "Микросервисы"],
    stats: { years: "Лет опыта", projects: "Проектов", companies: "Компаний", team: "Коллег в команде" },
    about: {
      tag: "01 — Обо мне", title: "Немного обо мне",
      p1: "Я увлечённый Software Engineer с опытом более 2 лет. Моя цель — соединять инновации с инженерным мастерством.",
      p2: "Моя сильная сторона — бэкенд на .NET: чистые API, оптимизация работы с базами данных и микросервисные архитектуры, надёжные под реальной нагрузкой государственного масштаба.",
      p3: "Я участвовал в продуктах в сфере соцзащиты, спорта и банковского дела — сейчас развиваю CRM-платформу в Agrobank на low-code системе Creatio.",
      location: "Локация", role: "Роль", focus: "Направление", langs: "Языки",
      h1Title: "Бэкенд", h1Text: "ASP.NET Core, ADO.NET, EF Core и Dapper — чистые, быстрые и тестируемые API.",
      h2Title: "Масштаб", h2Text: "Работал над платформой из 16 микросервисов для граждан по всей стране.",
      h3Title: "Командная работа", h3Text: "Agile/Scrum в командах из 30+ инженеров, PM и аналитиков.",
      h4Title: "Производительность", h4Text: "Оптимизация запросов, кэширование и прокси-сервисы для высоконагруженных систем."
    },
    exp: { tag: "02 — Опыт", title: "Где я работал" },
    proj: { tag: "03 — Проекты", title: "Что я создал", sub: "Подборка продуктов и платформ, над которыми я работал." },
    skills: { tag: "04 — Навыки", title: "Мой инструментарий" },
    contact: {
      tag: "05 — Контакты", title: "Давайте работать вместе",
      sub: "Открыт к backend и full-stack предложениям. Напишите мне — обычно отвечаю в течение дня.",
      email: "Почта", phone: "Телефон", fName: "Имя", fEmail: "Почта", fMsg: "Сообщение", send: "Отправить",
      sent: "Спасибо! Сообщение готово в вашем почтовом клиенте."
    },
    footer: { built: "Сделано с заботой" },
    labels: { liveLabel: "Онлайн", featured: "Избранное" }
  },

  uz: {
    nav: { about: "Men haqimda", experience: "Tajriba", projects: "Loyihalar", skills: "Ko'nikmalar", contact: "Aloqa", resume: "Rezyume" },
    hero: {
      badge: "Yangi imkoniyatlarga ochiqman",
      greeting: "Salom, men",
      roleStatic: "Software Engineer",
      tagline: ".NET'da ishonchli va yuqori unumdorlikdagi backend tizimlar quraman — davlat miqyosidagi mikroservislardan tortib bank CRM platformalarigacha.",
      ctaWork: "Ishlarimni ko'rish",
      ctaContact: "Bog'lanish",
      fcBackend: "Backend", fcArch: "Arxitektura", fcCurrent: "Hozir"
    },
    roles: ["Backend dasturchi", ".NET muhandisi", "CRM dasturchi", "Mikroservis arxitektori"],
    stats: { years: "Yillik tajriba", projects: "Loyiha", companies: "Kompaniya", team: "Jamoadosh" },
    about: {
      tag: "01 — Men haqimda", title: "Men haqimda qisqacha",
      p1: "Men 2+ yillik professional tajribaga ega, ishtiyoqli Software Engineerman. Maqsadim — innovatsiyani muhandislik mahorati bilan uyg'unlashtirish.",
      p2: "Asosiy kuchim — .NET'da backend ishlab chiqish: toza API'lar dizayni, ma'lumotlar bazasi bilan ishlashni optimallashtirish va davlat miqyosidagi real yuk ostida ishonchli ishlaydigan mikroservis arxitekturalarini qurish.",
      p3: "Ijtimoiy himoya, sport boshqaruvi va bank sohalarida mahsulotlar yetkazib berganman — hozirda Agrobankda Creatio low-code tizimida CRM platformasini ishlab chiqyapman.",
      location: "Manzil", role: "Lavozim", focus: "Yo'nalish", langs: "Tillar",
      h1Title: "Backend mahorati", h1Text: "ASP.NET Core, ADO.NET, EF Core va Dapper — toza, tez va testlanadigan API'lar.",
      h2Title: "Miqyos", h2Text: "Butun mamlakat fuqarolariga xizmat qiluvchi 16 ta mikroservisli platformada ishlaganman.",
      h3Title: "Jamoaviy ish", h3Text: "30+ muhandis, PM va tahlilchidan iborat jamoalarda Agile/Scrum hamkorligi.",
      h4Title: "Unumdorlik", h4Text: "Yuqori yuklamali tizimlar uchun so'rovlarni optimallashtirish, keshlash va proksi xizmatlar."
    },
    exp: { tag: "02 — Tajriba", title: "Qayerda ishlaganman" },
    proj: { tag: "03 — Loyihalar", title: "Men yaratgan ishlar", sub: "Men ishlab chiqqan mahsulot va platformalardan tanlanma." },
    skills: { tag: "04 — Ko'nikmalar", title: "Mening vositalarim" },
    contact: {
      tag: "05 — Aloqa", title: "Keling, birga ishlaymiz",
      sub: "Backend va full-stack takliflariga ochiqman. Menga yozing — odatda bir kun ichida javob beraman.",
      email: "Email", phone: "Telefon", fName: "Ism", fEmail: "Email", fMsg: "Xabar", send: "Xabar yuborish",
      sent: "Rahmat! Xabaringiz email ilovangizda tayyor."
    },
    footer: { built: "Mehr bilan yaratilgan" },
    labels: { liveLabel: "Online", featured: "Tanlangan" }
  }
};

/* ---- Experience (per language) ---- */
const EXPERIENCE = {
  en: [
    {
      role: "Software Engineer", company: "Agrobank", period: "Dec 2025 — Present",
      bullets: [
        "CRM Developer on the Creatio low-code platform for a national bank.",
        "Built and customized frontend components with JavaScript inside Creatio.",
        "Implemented business processes, workflows and UI logic across the CRM.",
        "Integrated external services & APIs and improved overall UX and performance."
      ],
      tags: ["Creatio", "JavaScript", "BPMN", "CRM", "Agile"]
    },
    {
      role: "Software Engineer", company: "IHMA (ihma.uz)", period: "Aug 2024 — Dec 2025",
      bullets: [
        "Social-protection platform helping citizens in need access state assistance.",
        "Built on a 16-service microservices architecture, each service self-contained.",
        "Worked in a strong junior role within a 22+ backend & 7+ frontend team.",
        "ASP.NET backend with Oracle / PostgreSQL and secure system integration."
      ],
      tags: ["ASP.NET", "Microservices", "Oracle", "PostgreSQL"]
    },
    {
      role: "Software Engineer", company: "Webase.uz", period: "Nov 2023 — Aug 2024",
      bullets: [
        "My first official role — delivered 3 government / state projects.",
        "Wrote optimized ADO.NET queries against PostgreSQL databases.",
        "Managed tasks with Jira and YouTrack in a cross-functional team.",
        "Team of 10+: 1 full-stack, 6 backend, 3 frontend and a project manager."
      ],
      tags: ["ASP.NET", "ADO.NET", "PostgreSQL", "Jira"]
    }
  ],
  ru: [
    {
      role: "Software Engineer", company: "Agrobank", period: "Дек 2025 — наст. время",
      bullets: [
        "CRM-разработчик на low-code платформе Creatio для национального банка.",
        "Создавал и кастомизировал фронтенд-компоненты на JavaScript внутри Creatio.",
        "Реализовал бизнес-процессы, workflow и UI-логику в CRM.",
        "Интегрировал внешние сервисы и API, улучшал UX и производительность."
      ],
      tags: ["Creatio", "JavaScript", "BPMN", "CRM", "Agile"]
    },
    {
      role: "Software Engineer", company: "IHMA (ihma.uz)", period: "Авг 2024 — Дек 2025",
      bullets: [
        "Платформа соцзащиты, помогающая нуждающимся получать гос. помощь.",
        "Построена на микросервисной архитектуре из 16 сервисов.",
        "Работал junior-разработчиком в команде из 22+ backend и 7+ frontend.",
        "Бэкенд на ASP.NET с Oracle / PostgreSQL и безопасной интеграцией."
      ],
      tags: ["ASP.NET", "Микросервисы", "Oracle", "PostgreSQL"]
    },
    {
      role: "Software Engineer", company: "Webase.uz", period: "Ноя 2023 — Авг 2024",
      bullets: [
        "Моя первая официальная работа — реализовал 3 государственных проекта.",
        "Писал оптимизированные ADO.NET запросы к базам PostgreSQL.",
        "Вёл задачи в Jira и YouTrack в кросс-функциональной команде.",
        "Команда 10+: 1 full-stack, 6 backend, 3 frontend и менеджер проекта."
      ],
      tags: ["ASP.NET", "ADO.NET", "PostgreSQL", "Jira"]
    }
  ],
  uz: [
    {
      role: "Software Engineer", company: "Agrobank", period: "Dek 2025 — Hozir",
      bullets: [
        "Milliy bank uchun Creatio low-code platformasida CRM dasturchi.",
        "Creatio ichida JavaScript bilan frontend komponentlar yaratdim va moslashtirdim.",
        "CRM bo'ylab biznes-jarayonlar, workflow va UI mantiqni amalga oshirdim.",
        "Tashqi xizmatlar va API'larni integratsiya qilib, UX va unumdorlikni yaxshiladim."
      ],
      tags: ["Creatio", "JavaScript", "BPMN", "CRM", "Agile"]
    },
    {
      role: "Software Engineer", company: "IHMA (ihma.uz)", period: "Avg 2024 — Dek 2025",
      bullets: [
        "Muhtoj fuqarolarga davlat yordamini yetkazuvchi ijtimoiy himoya platformasi.",
        "16 ta mustaqil mikroservisli arxitektura asosida qurilgan.",
        "22+ backend va 7+ frontend dasturchidan iborat jamoada kuchli junior rolida.",
        "Oracle / PostgreSQL bilan ASP.NET backend va xavfsiz integratsiya."
      ],
      tags: ["ASP.NET", "Mikroservis", "Oracle", "PostgreSQL"]
    },
    {
      role: "Software Engineer", company: "Webase.uz", period: "Noy 2023 — Avg 2024",
      bullets: [
        "Birinchi rasmiy ishim — 3 ta davlat loyihasini amalga oshirdim.",
        "PostgreSQL bazalariga optimallashtirilgan ADO.NET so'rovlar yozdim.",
        "Kross-funksional jamoada Jira va YouTrack bilan vazifalarni boshqardim.",
        "10+ jamoa: 1 full-stack, 6 backend, 3 frontend va loyiha menejeri."
      ],
      tags: ["ASP.NET", "ADO.NET", "PostgreSQL", "Jira"]
    }
  ]
};

/* ---- Projects (per language) ---- */
const PROJECTS = {
  en: [
    { emoji: "🏦", cover: "g1", title: "Agrobank CRM", link: "crm.agrobank.uz", year: "2025", featured: true,
      desc: "Banking CRM on the Creatio low-code platform. Built Auto Loan & Micro Loan modules covering application, scoring, approval workflows and full loan lifecycle.",
      tags: ["Creatio", "JavaScript", "BPMN", "Banking"] },
    { emoji: "🤝", cover: "g2", title: "IHMA — Social Care", link: "ihma.uz", year: "2024", featured: true,
      desc: "Government welfare platform helping people in need. Microservices architecture with 16 services, ASP.NET and Oracle ensuring secure data and seamless integration.",
      tags: ["ASP.NET", "Microservices", "Oracle"] },
    { emoji: "🛡️", cover: "g3", title: "Vasiylik", link: "Guardianship system", year: "2024", featured: false,
      desc: "Government-backed system for managing guardianship and care placement. Robust backend with ASP.NET Web API, PostgreSQL and ADO.NET.",
      tags: ["ASP.NET", "PostgreSQL", "ADO.NET"] },
    { emoji: "💼", cover: "g4", title: "Kam.ihma.uz", link: "Employment & allowances", year: "2024", featured: false,
      desc: "Initiative providing employment and allowances to the community. Secure backend built with ASP.NET Web API and PostgreSQL.",
      tags: ["ASP.NET", "PostgreSQL", "REST API"] },
    { emoji: "🔀", cover: "g5", title: "IHMA Integration Proxy", link: "Common proxy system", year: "2024", featured: false,
      desc: "High-performance proxy server built with ASP.NET Core — secure web request handling, traffic routing and access control across services.",
      tags: ["ASP.NET Core", "Proxy", "Routing"] },
    { emoji: "🏅", cover: "g6", title: "Sport.uz Suite", link: "my / esp / adm.sport.uz", year: "2024", featured: true,
      desc: "Digitalization of the Ministry of Sports: a user portal for athletes, an ERP for finance/HR/logistics, and an admin panel — three interconnected systems.",
      tags: ["ASP.NET Core", "ERP", "PostgreSQL"] }
  ],
  ru: [
    { emoji: "🏦", cover: "g1", title: "Agrobank CRM", link: "crm.agrobank.uz", year: "2025", featured: true,
      desc: "Банковская CRM на low-code платформе Creatio. Разработал модули Авто- и Микрокредитов: заявки, скоринг, workflow одобрения и полный жизненный цикл кредита.",
      tags: ["Creatio", "JavaScript", "BPMN", "Банкинг"] },
    { emoji: "🤝", cover: "g2", title: "IHMA — Соцзащита", link: "ihma.uz", year: "2024", featured: true,
      desc: "Государственная платформа соцпомощи нуждающимся. Микросервисная архитектура из 16 сервисов, ASP.NET и Oracle с безопасной интеграцией данных.",
      tags: ["ASP.NET", "Микросервисы", "Oracle"] },
    { emoji: "🛡️", cover: "g3", title: "Vasiylik", link: "Система опеки", year: "2024", featured: false,
      desc: "Государственная система управления опекой и размещением под уход. Надёжный бэкенд на ASP.NET Web API, PostgreSQL и ADO.NET.",
      tags: ["ASP.NET", "PostgreSQL", "ADO.NET"] },
    { emoji: "💼", cover: "g4", title: "Kam.ihma.uz", link: "Занятость и пособия", year: "2024", featured: false,
      desc: "Инициатива по обеспечению занятости и пособий для населения. Безопасный бэкенд на ASP.NET Web API и PostgreSQL.",
      tags: ["ASP.NET", "PostgreSQL", "REST API"] },
    { emoji: "🔀", cover: "g5", title: "IHMA Integration Proxy", link: "Прокси-система", year: "2024", featured: false,
      desc: "Высокопроизводительный прокси-сервер на ASP.NET Core — безопасная обработка запросов, маршрутизация трафика и контроль доступа между сервисами.",
      tags: ["ASP.NET Core", "Proxy", "Routing"] },
    { emoji: "🏅", cover: "g6", title: "Sport.uz Suite", link: "my / esp / adm.sport.uz", year: "2024", featured: true,
      desc: "Цифровизация Министерства спорта: портал для спортсменов, ERP для финансов/HR/логистики и админ-панель — три взаимосвязанные системы.",
      tags: ["ASP.NET Core", "ERP", "PostgreSQL"] }
  ],
  uz: [
    { emoji: "🏦", cover: "g1", title: "Agrobank CRM", link: "crm.agrobank.uz", year: "2025", featured: true,
      desc: "Creatio low-code platformasidagi bank CRM tizimi. Avtokredit va Mikrokredit modullarini yaratdim: ariza, skoring, tasdiqlash workflow va to'liq kredit hayot tsikli.",
      tags: ["Creatio", "JavaScript", "BPMN", "Bank"] },
    { emoji: "🤝", cover: "g2", title: "IHMA — Ijtimoiy himoya", link: "ihma.uz", year: "2024", featured: true,
      desc: "Muhtojlarga yordam beruvchi davlat ijtimoiy platformasi. 16 ta xizmatdan iborat mikroservis arxitekturasi, ASP.NET va Oracle bilan xavfsiz integratsiya.",
      tags: ["ASP.NET", "Mikroservis", "Oracle"] },
    { emoji: "🛡️", cover: "g3", title: "Vasiylik", link: "Vasiylik tizimi", year: "2024", featured: false,
      desc: "Vasiylik va parvarishni boshqarish bo'yicha davlat tizimi. ASP.NET Web API, PostgreSQL va ADO.NET'da mustahkam backend.",
      tags: ["ASP.NET", "PostgreSQL", "ADO.NET"] },
    { emoji: "💼", cover: "g4", title: "Kam.ihma.uz", link: "Bandlik va nafaqalar", year: "2024", featured: false,
      desc: "Aholini ish bilan ta'minlash va nafaqalar berish tashabbusi. ASP.NET Web API va PostgreSQL'da xavfsiz backend.",
      tags: ["ASP.NET", "PostgreSQL", "REST API"] },
    { emoji: "🔀", cover: "g5", title: "IHMA Integration Proxy", link: "Umumiy proksi tizimi", year: "2024", featured: false,
      desc: "ASP.NET Core'da qurilgan yuqori unumdorlikdagi proksi-server — xavfsiz so'rovlarni qayta ishlash, trafikni yo'naltirish va kirish nazorati.",
      tags: ["ASP.NET Core", "Proxy", "Routing"] },
    { emoji: "🏅", cover: "g6", title: "Sport.uz Suite", link: "my / esp / adm.sport.uz", year: "2024", featured: true,
      desc: "Sport vazirligini raqamlashtirish: sportchilar uchun portal, moliya/HR/logistika uchun ERP va admin panel — uchta o'zaro bog'liq tizim.",
      tags: ["ASP.NET Core", "ERP", "PostgreSQL"] }
  ]
};

/* ---- Skills (labels per language, items shared) ---- */
const SKILLS = {
  titles: {
    en: { backend: "Backend", db: "Databases", tools: "Tools & DevOps", frontend: "Frontend" },
    ru: { backend: "Бэкенд", db: "Базы данных", tools: "Инструменты и DevOps", frontend: "Фронтенд" },
    uz: { backend: "Backend", db: "Ma'lumotlar bazasi", tools: "Vositalar va DevOps", frontend: "Frontend" }
  },
  groups: [
    { key: "backend", icon: "⚙️", items: [".NET 5–8", "ASP.NET Core", "ADO.NET", "Entity Framework", "Dapper", "REST APIs", "Microservices"] },
    { key: "db", icon: "🗄️", items: ["PostgreSQL", "Oracle", "SQL", "Query Optimization"] },
    { key: "tools", icon: "🛠️", items: ["Docker", "Git", "Jira", "YouTrack", "Creatio (BPMN)", "Agile / Scrum"] },
    { key: "frontend", icon: "🎨", items: ["JavaScript", "HTML", "CSS", "Vue (basic)"] }
  ]
};
