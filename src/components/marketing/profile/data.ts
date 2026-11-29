// Company profile copy. Same shape in both locales — the sheets render either one.
// Honest by design: a newly registered company, no client names, no invented numbers.

export type WorkItem = {
  name: string;
  sector: string;
  line: string;
  url: string;
  /** Local image under /public, or null for a clean name tile. */
  image: string | null;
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
  work: { eyebrow: string; title: string; intro: string; items: WorkItem[]; note: string };
  tech: {
    eyebrow: string;
    title: string;
    lede: string;
    groups: { title: string; items: { name: string; logo: string; blurb: string }[] }[];
  };
  team: {
    eyebrow: string;
    title: string;
    founder: { name: string; role: string; bio: string };
    teamTitle: string;
    roles: { title: string; body: string }[];
    contactTitle: string;
    labels: { email: string; sales: string; phone: string; address: string; web: string };
    address: string;
    scan: string;
  };
};

export const CONTACT = {
  email: "hi@databayt.org",
  sales: "sales@databayt.org",
  phone: "+966 55 772 1603",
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
      eyebrow: "Who we are",
      title: "We sell time: the hours repetitive work takes from you.",
      paragraphs: [
        "Databayt is an open-source, Arabic-first software company. We build the products that run real operations: schools, clinics, shops and homes. Hogwarts for schools, Mkan for homes, Souq for shops, Shifa for clinics.",
        "Everything grows from one codebase, a living library of components, templates and blocks. What we build for one client becomes a stronger foundation for the next, so each project starts further ahead.",
        "Every line of code is open, so you can see exactly what runs your business. We remove the repetitive work so your people get their hours back.",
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
        { word: "Web", title: "Web design and development", body: "Websites and web platforms that look sharp and load fast, in Arabic and English, with roles, dashboards and reporting built around how you work." },
        { word: "Mobile", title: "Mobile apps", body: "iOS and Android apps that work alongside your web platform, with notifications, offline use and your own brand in the stores." },
        { word: "Automation", title: "Business automation", body: "We find the repeated manual work (forms, approvals, reports, follow-ups) and turn it into systems that run themselves." },
        { word: "AI", title: "AI assistants and agents", body: "Assistants that answer your customers and staff, read documents and handle routine requests, built on the latest models." },
      ],
    },
    work: {
      eyebrow: "Work",
      title: "Live builds",
      intro: "Six products we built and run. Each one is online and can be opened today.",
      items: [
        {
          name: "Hogwarts",
          sector: "Education",
          line: "School management for multiple schools on one platform, with an AI assistant. Used by pilot schools.",
          url: "balqalam.com",
          image: null,
        },
        {
          name: "Mkan",
          sector: "Rentals",
          line: "A rentals marketplace for listing, searching and booking homes.",
          url: "mkan.sd",
          image: null,
        },
        {
          name: "Souq",
          sector: "E-commerce",
          line: "A multi-vendor marketplace with vendor dashboards, cart and checkout.",
          url: "ec.databayt.org",
          image: null,
        },
        {
          name: "Shifa",
          sector: "Healthcare",
          line: "Medical appointment booking for clinics and patients.",
          url: "hc.databayt.org",
          image: null,
        },
        {
          name: "Space",
          sector: "Coworking",
          line: "A coworking hub: spaces, memberships and bookings in one place.",
          url: "space.databayt.org",
          image: "/marketing/site/space.webp",
        },
        {
          name: "Seek",
          sector: "Recruitment",
          line: "A recruitment platform where candidates find roles and employers hire.",
          url: "seek.databayt.org",
          image: "/marketing/site/seek.webp",
        },
      ],
      note: "Built by the founder and the Databayt team.",
    },
    tech: {
      eyebrow: "Technology",
      title: "Built on a modern, open stack",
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
      eyebrow: "Team and contact",
      title: "A small team that stays close",
      founder: {
        name: "Osman Abdout",
        role: "Founder and Director",
        bio: "Electrical engineer with ten years of experience, and a software engineer. He designs the architecture and leads every build.",
      },
      teamTitle: "The team",
      roles: [
        { title: "QA and sales", body: "Testing, client onboarding and proposals." },
        { title: "Research and development", body: "New features, tooling and automation." },
        { title: "Operations", body: "Hosting, support and day-to-day delivery." },
      ],
      contactTitle: "Contact",
      labels: {
        email: "Email",
        sales: "Sales",
        phone: "Phone / WhatsApp",
        address: "Address",
        web: "Website",
      },
      address: "KG 29, Akintwari, Kibagabaga, Kimironko, Gasabo, Kigali, Rwanda",
      scan: "Scan to open databayt.org",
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
      eyebrow: "من نحن",
      title: "نبيع الوقت: الساعات التي تأخذها منك المهام المتكررة.",
      paragraphs: [
        "داتابيت شركة برمجيات مفتوحة المصدر، عربية أولاً. نبني المنتجات التي تُدير العمليات الواقعية: المدارس والعيادات والمتاجر والمنازل. هوجورتس للمدارس، ومكان للمنازل، وسوق للمتاجر، وشفاء للعيادات.",
        "كل ذلك ينمو من قاعدة كود واحدة، مكتبة حية من المكوّنات والقوالب والكتل. ما نبنيه لعميل يصبح أساسًا أقوى للعميل التالي، فيبدأ كل مشروع من نقطة أبعد.",
        "كل سطر من الكود مفتوح، فترى بالضبط ما يُدير عملك. نزيل المهام المتكررة ليستعيد فريقك ساعاته.",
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
        { word: "الويب", title: "تصميم وتطوير الويب", body: "مواقع ومنصات ويب أنيقة وسريعة، بالعربية والإنجليزية، بأدوار ولوحات تحكم وتقارير مبنية حول طريقة عملك." },
        { word: "الجوال", title: "تطبيقات الجوال", body: "تطبيقات iOS وAndroid تعمل مع منصتك على الويب، بالإشعارات والعمل دون اتصال وعلامتك التجارية في المتاجر." },
        { word: "الأتمتة", title: "أتمتة الأعمال", body: "نحدّد العمل اليدوي المتكرر (النماذج والموافقات والتقارير والمتابعات) ونحوّله إلى أنظمة تعمل وحدها." },
        { word: "الذكاء", title: "مساعدون ووكلاء بالذكاء الاصطناعي", body: "مساعدون يجيبون عملاءك وموظفيك، ويقرؤون المستندات، وينجزون الطلبات الروتينية، مبنيّون على أحدث النماذج." },
      ],
    },
    work: {
      eyebrow: "أعمالنا",
      title: "منتجات تعمل اليوم",
      intro: "ستة منتجات بنيناها ونشغّلها. كلٌّ منها متاح على الإنترنت ويمكن فتحه الآن.",
      items: [
        {
          name: "هوغورتس",
          sector: "التعليم",
          line: "إدارة مدارس متعددة على منصة واحدة، مع مساعد ذكي. تستخدمها مدارس تجريبية.",
          url: "balqalam.com",
          image: null,
        },
        {
          name: "مكان",
          sector: "الإيجارات",
          line: "سوق للإيجارات لعرض المنازل والبحث عنها وحجزها.",
          url: "mkan.sd",
          image: null,
        },
        {
          name: "سوق",
          sector: "التجارة الإلكترونية",
          line: "سوق متعدد البائعين بلوحات تحكم للبائعين وسلة شراء ودفع.",
          url: "ec.databayt.org",
          image: null,
        },
        {
          name: "شفاء",
          sector: "الرعاية الصحية",
          line: "حجز المواعيد الطبية للعيادات والمرضى.",
          url: "hc.databayt.org",
          image: null,
        },
        {
          name: "سبيس",
          sector: "مساحات العمل المشتركة",
          line: "مركز للعمل المشترك: المساحات والاشتراكات والحجوزات في مكان واحد.",
          url: "space.databayt.org",
          image: "/marketing/site/space.webp",
        },
        {
          name: "سيك",
          sector: "التوظيف",
          line: "منصة توظيف يجد فيها المرشحون الوظائف ويستقطب أصحاب العمل الكفاءات.",
          url: "seek.databayt.org",
          image: "/marketing/site/seek.webp",
        },
      ],
      note: "من بناء المؤسس وفريق داتابيت.",
    },
    tech: {
      eyebrow: "التقنيات",
      title: "مبنية على تقنيات حديثة ومفتوحة",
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
      eyebrow: "الفريق والتواصل",
      title: "فريق صغير قريب منك",
      founder: {
        name: "عثمان عبدو",
        role: "المؤسس والمدير",
        bio: "مهندس كهرباء بخبرة عشر سنوات، ومهندس برمجيات. يضع البنية التقنية ويقود كل مشروع.",
      },
      teamTitle: "الفريق",
      roles: [
        { title: "ضمان الجودة والمبيعات", body: "الاختبار واستقبال العملاء وإعداد العروض." },
        { title: "البحث والتطوير", body: "الميزات الجديدة والأدوات والأتمتة." },
        { title: "العمليات", body: "الاستضافة والدعم والتنفيذ اليومي." },
      ],
      contactTitle: "تواصل معنا",
      labels: {
        email: "البريد الإلكتروني",
        sales: "المبيعات",
        phone: "الهاتف / واتساب",
        address: "العنوان",
        web: "الموقع الإلكتروني",
      },
      address: "KG 29، أكينتواري، كيباغاباغا، كيميرونكو، غاسابو، كيغالي، رواندا",
      scan: "امسح الرمز لفتح databayt.org",
    },
  },
};
