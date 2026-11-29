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
    factsTitle: string;
    facts: { k: string; v: string; ltr?: boolean }[];
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { word: string; title: string; body: string }[];
  };
  work: { eyebrow: string; title: string; intro: string; items: WorkItem[]; note: string };
  how: {
    eyebrow: string;
    title: string;
    lede: string;
    stats: { n: string; label: string }[];
    stepsTitle: string;
    steps: { title: string; body: string }[];
    principles: { title: string; body: string }[];
    stackTitle: string;
    stack: string[];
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
      title: "Software that runs the business, in Arabic and English.",
      paragraphs: [
        "Databayt builds and runs business-automation software. We design the platforms organisations use every day, from school management to rentals, retail and recruitment, and we work in Arabic and English from the first screen.",
        "We are based in Kigali and serve clients in Rwanda, East Africa, Sudan and the Gulf. Our code is open source under the SSPL licence, so clients can see exactly what they are running.",
        "Databayt is a newly registered company. The products shown in this profile were built by the founder and the team, and they are live today.",
      ],
      factsTitle: "Company facts",
      facts: [
        { k: "Legal name", v: "DATABAYT LTD", ltr: true },
        { k: "Registered in Rwanda", v: "8 November 2026" },
        { k: "TIN / company code", v: "157332933", ltr: true },
        {
          k: "Registered office",
          v: "KG 29, Akintwari, Kibagabaga, Kimironko, Gasabo, Kigali, Rwanda",
        },
        { k: "Managing Director", v: "Osman Mohamedelamin Osman Ali" },
        {
          k: "Registered activities (ISIC)",
          v: "6201 Computer programming · 6202 Computer consultancy · 6311 Data processing and hosting · 8549 Computer training",
        },
        { k: "Website", v: "databayt.org", ltr: true },
        { k: "Email", v: "hi@databayt.org", ltr: true },
      ],
    },
    services: {
      eyebrow: "Services",
      title: "What we do for you",
      intro: "Five services, one team. We build the system, run it, and teach your people to use it.",
      items: [
        {
          word: "Platforms",
          title: "Custom web platforms and SaaS",
          body: "Multi-user platforms with roles, permissions and reporting, built around how your organisation actually works.",
        },
        {
          word: "Automation",
          title: "Business automation and AI assistants",
          body: "We remove repeated manual work and add assistants that answer questions and handle routine requests.",
        },
        {
          word: "Hosting",
          title: "Hosting and operations",
          body: "We host, monitor, back up and update what we build, so the system stays available. (ISIC 6311)",
        },
        {
          word: "Training",
          title: "Training for the people who use the system",
          body: "Hands-on sessions and written guides for every role, so the system is used well from the first day. (ISIC 8549)",
        },
        {
          word: "Design",
          title: "Design and branding",
          body: "Interfaces, identity and print material that look consistent across web, mobile and paper.",
        },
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
    how: {
      eyebrow: "How we work",
      title: "A method you can follow",
      lede: "Written sign-offs, short steps with demos, and a rehearsed migration. Every number below is a fact about us today.",
      stats: [
        { n: "4", label: "registered activities" },
        { n: "2", label: "languages, Arabic and English" },
        { n: "6", label: "live products" },
        { n: "5", label: "delivery steps" },
        { n: "100%", label: "open source" },
      ],
      stepsTitle: "Delivery in five steps",
      steps: [
        { title: "Requirements and design", body: "Written sign-off before we build." },
        { title: "Build in short steps", body: "A demo at the end of every step." },
        { title: "Data migration", body: "Rehearsed on a test copy first." },
        { title: "Testing", body: "End-to-end tests and access checks." },
        { title: "Training and handover", body: "Support continues after go-live." },
      ],
      principles: [
        {
          title: "Arabic and English, RTL built in",
          body: "Every screen, form and printout works right-to-left from the start, not as an afterthought.",
        },
        {
          title: "Open source",
          body: "Clients can see the code. Nothing is hidden behind a black box.",
        },
      ],
      stackTitle: "Our stack",
      stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Cloudflare"],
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
      title: "برمجيات تُدير أعمالك، بالعربية والإنجليزية.",
      paragraphs: [
        "تبني داتابيت برمجيات لأتمتة الأعمال وتشغّلها. نصمم المنصات التي تعتمد عليها المؤسسات يوميًا، من إدارة المدارس إلى الإيجارات والتجارة والتوظيف، ونعمل بالعربية والإنجليزية منذ الشاشة الأولى.",
        "يقع مقرنا في كيغالي، ونخدم عملاء في رواندا وشرق أفريقيا والسودان ودول الخليج. شيفرتنا مفتوحة المصدر برخصة SSPL، ليطّلع العميل على ما يشغّله بالضبط.",
        "داتابيت شركة حديثة التسجيل. المنتجات المعروضة في هذا الملف من بناء المؤسس وفريق الشركة، وهي تعمل اليوم على الإنترنت.",
      ],
      factsTitle: "بيانات الشركة",
      facts: [
        { k: "الاسم القانوني", v: "DATABAYT LTD", ltr: true },
        { k: "تاريخ التسجيل في رواندا", v: "8 نوفمبر 2026" },
        { k: "الرقم الضريبي / رمز الشركة", v: "157332933", ltr: true },
        {
          k: "المقر المسجل",
          v: "KG 29، أكينتواري، كيباغاباغا، كيميرونكو، غاسابو، كيغالي، رواندا",
        },
        { k: "المدير العام", v: "عثمان محمد الأمين عثمان علي" },
        {
          k: "الأنشطة المسجلة (ISIC)",
          v: "6201 البرمجة الحاسوبية · 6202 الاستشارات الحاسوبية · 6311 معالجة البيانات والاستضافة · 8549 التدريب على الحاسوب",
        },
        { k: "الموقع الإلكتروني", v: "databayt.org", ltr: true },
        { k: "البريد الإلكتروني", v: "hi@databayt.org", ltr: true },
      ],
    },
    services: {
      eyebrow: "الخدمات",
      title: "ما نقدمه لك",
      intro: "خمس خدمات في فريق واحد. نبني النظام ونشغّله وندرّب فريقك على استخدامه.",
      items: [
        {
          word: "المنصات",
          title: "منصات ويب مخصصة وبرمجيات كخدمة",
          body: "منصات متعددة المستخدمين بأدوار وصلاحيات وتقارير، مصممة وفق طريقة عمل مؤسستك الفعلية.",
        },
        {
          word: "الأتمتة",
          title: "أتمتة الأعمال والمساعدون الذكيون",
          body: "نُلغي العمل اليدوي المتكرر، ونضيف مساعدين يجيبون عن الأسئلة ويتولون الطلبات الروتينية.",
        },
        {
          word: "الاستضافة",
          title: "الاستضافة والتشغيل",
          body: "نستضيف ما نبنيه ونراقبه ونحتفظ بنسخه الاحتياطية ونحدّثه، ليبقى النظام متاحًا دائمًا. (ISIC 6311)",
        },
        {
          word: "التدريب",
          title: "تدريب مستخدمي النظام",
          body: "جلسات عملية وأدلة مكتوبة لكل دور وظيفي، ليُستخدم النظام بكفاءة منذ اليوم الأول. (ISIC 8549)",
        },
        {
          word: "التصميم",
          title: "التصميم والهوية البصرية",
          body: "واجهات وهوية ومواد مطبوعة متسقة عبر الويب والهاتف والورق.",
        },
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
    how: {
      eyebrow: "طريقة عملنا",
      title: "منهجية واضحة تستطيع متابعتها",
      lede: "اعتماد كتابي، ومراحل قصيرة بعروض تجريبية، وترحيل بيانات مجرَّب مسبقًا. كل رقم أدناه حقيقة عنا اليوم.",
      stats: [
        { n: "4", label: "أنشطة مسجلة" },
        { n: "2", label: "لغتان: العربية والإنجليزية" },
        { n: "6", label: "منتجات تعمل" },
        { n: "5", label: "خطوات للتسليم" },
        { n: "100%", label: "مفتوح المصدر" },
      ],
      stepsTitle: "التسليم في خمس خطوات",
      steps: [
        { title: "المتطلبات والتصميم", body: "اعتماد كتابي قبل أن نبدأ البناء." },
        { title: "البناء على مراحل قصيرة", body: "عرض تجريبي في نهاية كل مرحلة." },
        { title: "ترحيل البيانات", body: "نجربه أولًا على نسخة اختبارية." },
        { title: "الاختبار", body: "اختبارات شاملة وفحص للصلاحيات." },
        { title: "التدريب والتسليم", body: "يستمر الدعم بعد التشغيل." },
      ],
      principles: [
        {
          title: "العربية والإنجليزية، ودعم الاتجاه من اليمين إلى اليسار",
          body: "كل شاشة ونموذج ومطبوعة تعمل باتجاه اليمين إلى اليسار منذ البداية، لا كإضافة لاحقة.",
        },
        {
          title: "مفتوح المصدر",
          body: "يستطيع العميل الاطلاع على الشيفرة. لا شيء مخفي داخل صندوق مغلق.",
        },
      ],
      stackTitle: "التقنيات",
      stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Cloudflare"],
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
