// Company profile copy. Same shape in both locales — the sheets render either one.
// Honest by design: a newly registered company, no client names, no invented numbers.

export type WorkItem = {
  name: string;
  sector: string;
  line: string;
  url: string;
  /** The product's own logo, from its repo (public/profile/products/). */
  logo: string;
  /** Logo height in mm, tuned per mark so every logo reads at the same visual size. */
  h: number;
};

export type Profile = {
  footer: string;
  page: string;
  cover: { label: string; year: string; tagline: string; lead: string; highlight: string; url: string };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    modelsTitle: string;
    models: { title: string; body: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { word: string; title: string; body: string }[];
  };
  work: { eyebrow: string; title: string; intro: string; items: WorkItem[] };
  tech: {
    eyebrow: string;
    title: string;
    lede: string;
    groups: { title: string; items: { name: string; logo: string; blurb: string }[] }[];
  };
  team: {
    eyebrow: string;
    title: string;
    intro: string;
    contactTitle: string;
    labels: { email: string; sales: string; phone: string; address: string; web: string };
    address: string;
    /** Official registered name and tax number (RDB certificate, 2026-11-08). */
    legal: [string, string];
  };
};

export const CONTACT = {
  email: "hi@databayt.org",
  sales: "sales@databayt.org",
  phone: "+250 780 984 777",
  web: "databayt.org",
};

export const profile: { en: Profile; ar: Profile } = {
  en: {
    footer: "Databayt · Company profile",
    page: "Page",
    cover: {
      label: "Company profile",
      year: "2026",
      tagline: "Automate",
      lead: "the",
      highlight: "boring",
      url: "databayt.org",
    },
    about: {
      eyebrow: "Who",
      title: "We sell the origin of value: time.",
      paragraphs: [
        "Databayt is a software house. We build the systems that run real operations (schools, homes, shops and clinics) in Arabic and English from day one.",
        "Behind every project stands the Databayt organisation on GitHub: one codebase of ready components, templates and blocks, plus our own shadcn and Radix libraries, so every new build starts from proven, tested parts instead of a blank page.",
        "Our engine, Kun, runs on Claude. Agents, workflows and a shared vocabulary of keywords carry work from idea to production, and our CRM ties sales and support into the same loop.",
        "You get the output of a full product team, delivered faster, priced fairly and kept running long after launch, so your people get their hours back.",
      ],
      modelsTitle: "Business model",
      models: [
        { title: "Per project", body: "Custom builds for clients who need a specific operation automated, delivered on our shared foundation so they ship fast and stay maintainable." },
        { title: "Partners", body: "Teams outsource product development to us and get specialised talent for focused work, without building an engineering department of their own." },
        { title: "Codebase", body: "Reusable atoms, blocks and templates do most of the work. Contributors who extend the foundation earn a share of the value it creates." },
        { title: "SaaS", body: "Ready-to-deploy products (Hogwarts, Mkan, Souq, Shifa) for organisations with the same needs, funded by the customers who use them." },
      ],
    },
    services: {
      eyebrow: "Services",
      title: "What we do for you",
      intro: "Four services, one team. We design it, build it, automate it and make it smart.",
      items: [
        { word: "Web", title: "Web design and development", body: "Websites and web platforms that look sharp and load fast, in Arabic and English, with dashboards built around you." },
        { word: "Mobile", title: "Mobile apps", body: "iOS and Android apps that work alongside your web platform, with notifications, offline use and your brand in the stores." },
        { word: "Automation", title: "Business automation", body: "We find the repeated manual work (forms, approvals, reports, follow-ups) and turn it into systems that run by themselves." },
        { word: "AI", title: "AI assistants and agents", body: "Assistants that answer your customers and staff, read documents and handle routine requests, built on the latest models." },
      ],
    },
    work: {
      eyebrow: "Work",
      title: "Live builds",
      intro: "Five products we built and run. Each one is online and can be opened today.",
      items: [
        {
          name: "Bilqalam",
          sector: "Education",
          line: "School management for multiple schools on one platform, with an AI assistant. Used by pilot schools.",
          url: "balqalam.com",
          logo: "/profile/products/balqalam.png",
          h: 20,
        },
        {
          name: "Mkan",
          sector: "Rentals",
          line: "A rentals marketplace for listing, searching and booking homes.",
          url: "mkan.sd",
          logo: "/profile/products/mkan-rose.svg",
          h: 17,
        },
        {
          name: "Seek",
          sector: "Recruitment",
          line: "A recruitment platform where candidates find roles and employers hire.",
          url: "seek.databayt.org",
          logo: "/profile/products/seek.svg",
          h: 11,
        },
        {
          name: "Space",
          sector: "Coworking",
          line: "A coworking hub: spaces, memberships and bookings in one place.",
          url: "spacehub.sd",
          logo: "/profile/products/space.svg",
          h: 9,
        },
        {
          name: "Souq",
          sector: "E-commerce",
          line: "A multi-vendor marketplace with vendor dashboards, cart and checkout.",
          url: "ec.databayt.org",
          logo: "/profile/products/souq.png",
          h: 15,
        },
      ],
    },
    tech: {
      eyebrow: "Technology",
      title: "State-of-the-art technology",
      lede: "The same tools the best product teams use, chosen so what we build is fast, secure and easy to maintain long after handover.",
      groups: [
        {
          title: "Web and frontend",
          items: [
            { name: "Next.js", logo: "/profile/logos/nextdotjs.svg", blurb: "The web framework behind every product" },
            { name: "React", logo: "/profile/logos/react.svg", blurb: "Interfaces that respond instantly" },
            { name: "TypeScript", logo: "/profile/logos/typescript.svg", blurb: "Typed code that catches errors early" },
            { name: "Tailwind CSS", logo: "/profile/logos/tailwindcss.svg", blurb: "One design system, right to left and left to right" },
            { name: "shadcn/ui", logo: "/profile/logos/shadcnui.svg", blurb: "Accessible, open components" },
            { name: "Node.js", logo: "/profile/logos/nodejs.svg", blurb: "The server runtime" },
          ],
        },
        {
          title: "Data, cloud and delivery",
          items: [
            { name: "PostgreSQL", logo: "/profile/logos/postgresql.svg", blurb: "The database for every record" },
            { name: "Prisma", logo: "/profile/logos/prisma.svg", blurb: "Safe, typed access to the data" },
            { name: "Neon", logo: "/profile/logos/neon.svg", blurb: "Managed Postgres with backups and branches" },
            { name: "Cloudflare", logo: "/profile/logos/cloudflare.svg", blurb: "Hosting at the edge, close to your users" },
            { name: "Vercel", logo: "/profile/logos/vercel.svg", blurb: "Preview builds for every change" },
            { name: "GitHub", logo: "/profile/logos/github.svg", blurb: "Open code, history and reviews" },
          ],
        },
        {
          title: "Mobile and desktop",
          items: [
            { name: "Swift", logo: "/profile/logos/swift.svg", blurb: "Native iOS apps" },
            { name: "Android", logo: "/profile/logos/android.svg", blurb: "Android apps for phones and tablets" },
            { name: "Tauri", logo: "/profile/logos/tauri.svg", blurb: "Light desktop apps for Mac and Windows" },
          ],
        },
        {
          title: "Artificial intelligence",
          items: [
            { name: "Claude", logo: "/profile/logos/claude.svg", blurb: "Assistants, agents and the engine that builds with us" },
            { name: "Gemini", logo: "/profile/logos/gemini.svg", blurb: "Images, video and voice" },
            { name: "OpenAI", logo: "/profile/logos/openai.svg", blurb: "Language and speech models where they fit best" },
          ],
        },
      ],
    },
    team: {
      eyebrow: "Team",
      title: "The team",
      intro: "A team of creatives in technology, business management, design and writing.",
      contactTitle: "Contact",
      labels: {
        email: "Email",
        sales: "Sales",
        phone: "Phone / WhatsApp",
        address: "Address",
        web: "Website",
      },
      address: "Kibagabaga, Kigali",
      legal: ["Databayt LTD", "TIN 157332933"],
    },
  },

  ar: {
    footer: "داتابيت · الملف التعريفي",
    page: "صفحة",
    cover: {
      label: "الملف التعريفي للشركة",
      year: "2026",
      tagline: "أتمت",
      lead: "",
      highlight: "الممل",
      url: "databayt.org",
    },
    about: {
      eyebrow: "نحن",
      title: "نبيع أصل القيمة: الوقت.",
      paragraphs: [
        "داتابيت بيت برمجيات. نبني الأنظمة التي تُدير العمليات الواقعية (المدارس والمنازل والمتاجر والعيادات) بالعربية والإنجليزية من اليوم الأول.",
        "خلف كل مشروع تقف منظمة داتابيت على GitHub: قاعدة كود واحدة من المكوّنات والقوالب والكتل الجاهزة، ومكتباتنا الخاصة من shadcn وRadix، فيبدأ كل بناء جديد من أجزاء مجرّبة ومختبرة لا من صفحة بيضاء.",
        "محرّكنا «كن» يعمل على Claude: وكلاء وسير عمل ومفردات مشتركة من الكلمات المفتاحية تنقل العمل من الفكرة إلى الإنتاج، ونظام إدارة العملاء يربط المبيعات والدعم في الحلقة نفسها.",
        "تحصل على إنتاج فريق منتجات كامل، يُسلَّم أسرع وبسعر عادل ويبقى يعمل بعد الإطلاق بوقت طويل، ليستعيد فريقك ساعاته.",
      ],
      modelsTitle: "نموذج الأعمال",
      models: [
        { title: "لكل مشروع", body: "بناء مخصّص لعملاء يحتاجون أتمتة عملية بعينها، يُسلَّم على أساسنا المشترك ليصدر بسرعة ويبقى قابلًا للصيانة." },
        { title: "الشركاء", body: "تستعين الفرق بنا لتطوير منتجاتها وتصل إلى مواهب متخصّصة لعمل مركّز، دون تأسيس قسم هندسي خاص بها." },
        { title: "قاعدة الكود", body: "الذرّات والكتل والقوالب القابلة لإعادة الاستخدام تُنجز معظم العمل، ومن يوسّع هذا الأساس يكسب نصيبًا من القيمة التي يصنعها." },
        { title: "البرمجيات كخدمة", body: "منتجات جاهزة للنشر (هوجورتس، ومكان، وسوق، وشفاء) لمؤسسات لها الاحتياجات نفسها، يموّلها العملاء الذين يستخدمونها." },
      ],
    },
    services: {
      eyebrow: "الخدمات",
      title: "ما نقدمه لك",
      intro: "أربع خدمات في فريق واحد. نصمّم، ونبني، ونؤتمت، ونجعلها ذكية.",
      items: [
        { word: "الويب", title: "تصميم وتطوير الويب", body: "مواقع ومنصات ويب أنيقة وسريعة التحميل، بالعربية والإنجليزية، بأدوار ولوحات تحكم وتقارير مبنية حول طريقة عملك اليومية." },
        { word: "الجوال", title: "تطبيقات الجوال", body: "تطبيقات iOS وAndroid تعمل جنبًا إلى جنب مع منصتك على الويب، بالإشعارات والعمل دون اتصال وعلامتك التجارية في المتاجر." },
        { word: "الأتمتة", title: "أتمتة الأعمال", body: "نحدّد العمل اليدوي المتكرر من نماذج وموافقات وتقارير ومتابعات، ونحوّله إلى أنظمة ذكية تعمل وحدها دون تدخّل يومي." },
        { word: "الذكاء", title: "مساعدون ووكلاء بالذكاء الاصطناعي", body: "مساعدون يجيبون عملاءك وموظفيك على مدار الساعة، ويقرؤون المستندات، وينجزون الطلبات الروتينية، مبنيّون على أحدث النماذج." },
      ],
    },
    work: {
      eyebrow: "أعمالنا",
      title: "منتجات تعمل اليوم",
      intro: "خمسة منتجات بنيناها ونشغّلها. كلٌّ منها متاح على الإنترنت ويمكن فتحه الآن.",
      items: [
        {
          name: "بالقلم",
          sector: "التعليم",
          line: "إدارة مدارس متعددة على منصة واحدة، مع مساعد ذكي. تستخدمها مدارس تجريبية.",
          url: "balqalam.com",
          logo: "/profile/products/balqalam.png",
          h: 20,
        },
        {
          name: "مكان",
          sector: "الإيجارات",
          line: "سوق للإيجارات لعرض المنازل والبحث عنها وحجزها.",
          url: "mkan.sd",
          logo: "/profile/products/mkan-rose.svg",
          h: 17,
        },
        {
          name: "سيك",
          sector: "التوظيف",
          line: "منصة توظيف يجد فيها المرشحون الوظائف ويستقطب أصحاب العمل الكفاءات.",
          url: "seek.databayt.org",
          logo: "/profile/products/seek.svg",
          h: 11,
        },
        {
          name: "سبيس",
          sector: "مساحات العمل المشتركة",
          line: "مركز للعمل المشترك: المساحات والاشتراكات والحجوزات في مكان واحد.",
          url: "spacehub.sd",
          logo: "/profile/products/space.svg",
          h: 9,
        },
        {
          name: "سوق",
          sector: "التجارة الإلكترونية",
          line: "سوق متعدد البائعين بلوحات تحكم للبائعين وسلة شراء ودفع.",
          url: "ec.databayt.org",
          logo: "/profile/products/souq.png",
          h: 15,
        },
      ],
    },
    tech: {
      eyebrow: "التقنيات",
      title: "أحدث التقنيات",
      lede: "الأدوات نفسها التي تستخدمها أفضل فرق المنتجات، اخترناها ليبقى ما نبنيه سريعًا وآمنًا وسهل الصيانة بعد التسليم بوقت طويل.",
      groups: [
        {
          title: "الويب والواجهات",
          items: [
            { name: "Next.js", logo: "/profile/logos/nextdotjs.svg", blurb: "إطار الويب خلف كل منتجاتنا" },
            { name: "React", logo: "/profile/logos/react.svg", blurb: "واجهات تستجيب فورًا" },
            { name: "TypeScript", logo: "/profile/logos/typescript.svg", blurb: "كود مُنمَّط يكشف الأخطاء مبكرًا" },
            { name: "Tailwind CSS", logo: "/profile/logos/tailwindcss.svg", blurb: "نظام تصميم واحد من اليمين ومن اليسار" },
            { name: "shadcn/ui", logo: "/profile/logos/shadcnui.svg", blurb: "مكوّنات مفتوحة وسهلة الوصول" },
            { name: "Node.js", logo: "/profile/logos/nodejs.svg", blurb: "بيئة تشغيل الخادم" },
          ],
        },
        {
          title: "البيانات والسحابة والتسليم",
          items: [
            { name: "PostgreSQL", logo: "/profile/logos/postgresql.svg", blurb: "قاعدة البيانات لكل سجل" },
            { name: "Prisma", logo: "/profile/logos/prisma.svg", blurb: "وصول آمن ومُنمَّط إلى البيانات" },
            { name: "Neon", logo: "/profile/logos/neon.svg", blurb: "Postgres مُدار مع نسخ احتياطية وفروع" },
            { name: "Cloudflare", logo: "/profile/logos/cloudflare.svg", blurb: "استضافة على الحافة، قريبة من مستخدميك" },
            { name: "Vercel", logo: "/profile/logos/vercel.svg", blurb: "نسخة معاينة لكل تغيير" },
            { name: "GitHub", logo: "/profile/logos/github.svg", blurb: "كود مفتوح وسجل ومراجعات" },
          ],
        },
        {
          title: "الجوال وسطح المكتب",
          items: [
            { name: "Swift", logo: "/profile/logos/swift.svg", blurb: "تطبيقات iOS أصلية" },
            { name: "Android", logo: "/profile/logos/android.svg", blurb: "تطبيقات أندرويد للهواتف والأجهزة اللوحية" },
            { name: "Tauri", logo: "/profile/logos/tauri.svg", blurb: "تطبيقات خفيفة لسطح المكتب على ماك وويندوز" },
          ],
        },
        {
          title: "الذكاء الاصطناعي",
          items: [
            { name: "Claude", logo: "/profile/logos/claude.svg", blurb: "مساعدون ووكلاء والمحرّك الذي يبني معنا" },
            { name: "Gemini", logo: "/profile/logos/gemini.svg", blurb: "الصور والفيديو والصوت" },
            { name: "OpenAI", logo: "/profile/logos/openai.svg", blurb: "نماذج اللغة والكلام حيث تناسب" },
          ],
        },
      ],
    },
    team: {
      eyebrow: "الفريق",
      title: "الفريق",
      intro: "فريق من المبدعين في التقنية وإدارة الأعمال والتصميم والكتابة.",
      contactTitle: "تواصل معنا",
      labels: {
        email: "البريد الإلكتروني",
        sales: "المبيعات",
        phone: "الهاتف / واتساب",
        address: "العنوان",
        web: "الموقع الإلكتروني",
      },
      address: "كيباغاباغا، كيغالي",
      legal: ["Databayt LTD", "الرقم الضريبي 157332933"],
    },
  },
};

// The team portraits (Figma: Hogwarts › A4 - 4), square crops shown as circles.
export const TEAM_PHOTOS = Array.from({ length: 8 }, (_, i) => `/profile/team/${i + 1}.jpg`);
