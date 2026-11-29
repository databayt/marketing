// Contract and invoice wording, Arabic first. Mirrors the contract in hogwarts
// content/docs-*/contract.mdx — keep the two in step.
// Price: kun D-20261129-pricing-minimum-quarters.

import type { Lang, PayIn } from "./terms";

export interface Clause {
  start: string;
  trialEnd: string; // the day billing starts
  freeMonths: string;
  hasFree: boolean;
  rate: string; // SAR a student a year
  minimum: string; // the minimum a year, e.g. "6,000 SAR"
  minStudents: string; // students the minimum covers, e.g. "250"
  students: string;
  total: string;
  quarter: string; // one instalment
  atMinimum: boolean; // the school is at or under the minimum
  custom: boolean; // over 1,000 students: its own contract
  yearEnd: string;
  payIn: PayIn;
}

// Databayt LTD as registered with RDB (certificate of 2026-11-08, kun jobs/packets/rdb).
export const COMPANY = {
  tin: "157332933",
  email: "hi@databayt.org",
  ar: {
    name: "داتابيت المحدودة (Databayt LTD)",
    reg: "شركة ذات مسؤولية محدودة مسجّلة في رواندا، رقم الشركة / الرقم الضريبي (TIN): ١٥٧٣٣٢٩٣٣",
    office: "KG 29، كيميرونكو، غاسابو، كيغالي، رواندا",
    rep: "يمثلها عثمان علي، المدير العام",
    signer: "عثمان علي",
    role: "المدير العام",
  },
  en: {
    name: "Databayt LTD",
    reg: "A limited company registered in Rwanda, company code / TIN 157332933",
    office: "KG 29, Kimironko, Gasabo, Kigali, Rwanda",
    rep: "Represented by Osman Ali, Managing Director",
    signer: "Osman Ali",
    role: "Managing Director",
  },
} as const;

// The letterhead of the Balqalam A4 template (Figma «A4 — بالقلم»).
export const BRAND = {
  ar: { name: "بالقلم", tagline: "نظام ادارة المدارس" },
  en: { name: "Balqalam", tagline: "School management system" },
  email: "sales@balqalam.com",
  phone: "+249963144047",
} as const;

const ar = (n: number) => n.toLocaleString("ar-u-nu-arab");

export const COPY = {
  ar: {
    page: (n: number, of: number) => `${ar(n)} من ${ar(of)}`,
    contract: {
      title: "بالقلم — عقد اشتراك",
      number: "رقم العقد",
      dated: "تاريخ العقد",
      parties: "الطرفان",
      first: "الطرف الأول",
      second: "الطرف الثاني",
      provider: "مزوّد منصة بالقلم، ويُشار إليه بـ«داتابيت».",
      school: "ويُشار إليه بـ«المدرسة».",
      licence: "رقم الترخيص / السجل",
      preamble: "اتفق الطرفان، وهما بكامل أهليتهما، على أن تشترك المدرسة في منصة بالقلم وفق البنود التالية:",
      terms: "البنود",
      termCols: ["#", "البند", "النص"],
      clauses: (c: Clause) =>
        [
          ["الخدمة", "تقدّم داتابيت للمدرسة منصة بالقلم كاملة على عنوانها الخاص، مع الاستضافة والنسخ الاحتياطي والتحديثات وتطبيق الجوال والدعم الفني، كما في الملحق الفني (البند ٤)."],
          c.hasFree && ["الفترة المجانية", `من ${c.start} حتى ${c.trialEnd} (${c.freeMonths}) دون أي مقابل.`],
          ["المدة", `يتبع العقد السنة الدراسية: يسري من ${c.trialEnd} حتى ${c.yearEnd}، ويتجدد تلقائيًا لكل سنة دراسية تالية بالأسعار نفسها ما لم يُخطر أحد الطرفين الآخر كتابيًا قبل ٣٠ يومًا من نهايتها.`],
          [
            "الرسوم والحد الأدنى",
            c.custom
              ? `فوق ١٬٠٠٠ طالب تكون للمدرسة رسوم خاصة: قيمة السنة ${c.total} عند ${c.students} طالبًا.`
              : `${c.rate} ريالًا لكل طالب في السنة، شاملة كل شيء دون أي ضريبة مضافة. الحد الأدنى للرسوم ${c.minimum} في السنة، ويغطي حتى ${c.minStudents} طالب، ويُدفع كاملًا ولو قلّ عدد الطلاب عن ذلك. يُضاف ${c.rate} ريالًا عن كل طالب فوق ${c.minStudents}. ` +
                (c.atMinimum ? `عدد طلاب المدرسة اليوم ${c.students}، فتكون قيمة السنة الحد الأدنى: ${c.total}.` : `عند ${c.students} طالبًا تكون قيمة السنة ${c.total}.`),
          ],
          [
            "الدفع",
            `أربع دفعات متساوية، كل دفعة ٢٥٪ (${c.quarter})، الأولى في ${c.trialEnd} وآخرها في ${c.yearEnd}، حسب جدول الدفعات (البند ٣). ` +
              (c.payIn === "sar-bank"
                ? "تُدفع بالريال السعودي بتحويل بنكي إلى الحساب المذكور في الفاتورة."
                : "تُدفع بالجنيه السوداني بسعر البنك يوم الدفع، عبر بنكك، إلى الحساب المذكور في الفاتورة.") +
              " إذا زاد عدد الطلاب عن الحد الأدنى تُحسب الدفعة بعدد الطلاب المسجّلين يوم استحقاقها.",
          ],
          ["التأخر في الدفع", "إذا تأخرت دفعة أكثر من ٣٠ يومًا بعد إخطار كتابي، يجوز لداتابيت إيقاف الوصول مؤقتًا حتى السداد، مع بقاء البيانات محفوظة."],
          ["البيانات والسرية", "بيانات المدرسة ملك لها، ويمكنها تصديرها في أي وقت. تحافظ داتابيت على سريتها ولا تستخدمها إلا لتقديم الخدمة ولا تشاركها مع أي جهة. تبقى محفوظة طوال سريان العقد وثلاثة أشهر بعد انتهائه لتصدّرها المدرسة، ثم تُحذف."],
          ["الملكية الفكرية", "المنصة وبرمجياتها ملك لداتابيت، وللمدرسة حق استخدامها طوال مدة العقد. المحتوى الذي تضيفه المدرسة ملك لها."],
          ["حدود المسؤولية", "لا تتجاوز مسؤولية داتابيت ما دفعته المدرسة خلال الاثني عشر شهرًا السابقة للمطالبة، ولا تشمل الأضرار غير المباشرة. لا يُسأل أي طرف عن تأخر سببه قوة قاهرة خارجة عن إرادته."],
          ["الإنهاء", "ينتهي العقد بعدم التجديد، أو بإخطار كتابي إذا أخلّ أحد الطرفين ببنوده ولم يصحّح الإخلال خلال ٣٠ يومًا، أو إذا تأخرت دفعة أكثر من ٦٠ يومًا بعد إخطار كتابي. تبقى الدفعات المستحقة قبل الإنهاء واجبة السداد."],
          ["النزاعات", "يسعى الطرفان إلى حل أي خلاف وديًا خلال ٣٠ يومًا، فإن تعذّر يُحال إلى المحاكم المختصة في كيغالي وفق قوانين جمهورية رواندا."],
          ["أحكام عامة", "هذا العقد وملحقه الفني هو الاتفاق الكامل بين الطرفين، ولا يُعدَّل إلا كتابيًا بتوقيعهما. تُرسل الإخطارات إلى البريد الإلكتروني المذكور في البند ١. يُحرَّر من نسختين، والتوقيع الإلكتروني معتمد."],
        ].filter(Boolean) as string[][],
      months: (n: number) => (n === 1 ? "شهر واحد" : n === 2 ? "شهران" : n <= 10 ? `${ar(n)} أشهر` : `${ar(n)} شهرًا`),
      schedule: "جدول الدفعات",
      scheduleCols: ["#", "تاريخ الاستحقاق", "النسبة", "المبلغ"],
      estimate: (min: string) => `المبالغ بعدد الطلاب الحالي. لا تقل قيمة السنة عن الحد الأدنى ${min}.`,
      annex: {
        title: "الملحق الفني",
        included: "يشمل الاشتراك",
        includedText:
          "إدارة الطلاب والقبول، الحضور، الجدول الدراسي، الدرجات والامتحانات، الرسوم والفواتير، بوابة وتطبيق أولياء الأمور، الإعلانات والرسائل، التعلّم والحصص المباشرة، التقارير؛ مع عنوان خاص على balqalam.com والاستضافة والنسخ الاحتياطي والمراقبة والتحديثات وإصلاحات الأمان وتطبيق الجوال.",
        support: "الدعم الفني",
        supportText: "عبر واتساب والبريد الإلكتروني، في ساعات العمل من الأحد إلى الخميس.",
        supportCols: ["الأولوية", "الرد الأول", "الحل"],
        supportRows: [
          ["حرجة: المنصة متوقفة", "ساعتان", "٢٤ ساعة"],
          ["كبيرة: ميزة أساسية لا تعمل", "يوم عمل", "٣ أيام عمل"],
          ["صغيرة: خطأ في العرض أو سؤال", "يوما عمل", "التحديث المجدول التالي"],
        ],
        fair: "الحصص المباشرة",
        fairText: (h: string) => `حصة المدرسة ${h} من الحصص المباشرة في الشهر (حتى ٢٥٠ طالبًا ١٠٠ ساعة، حتى ٥٠٠ طالب ٢٠٠ ساعة، وأكثر من ذلك ٤٠٠ ساعة).`,
        hours: (h: string) => `${h} ساعة`,
        paid: "يُسعَّر على حدة",
        paidText: "الميزات الخاصة بمدرسة واحدة، وساعات الحصص المباشرة الإضافية، واستيراد بيانات أكثر من ملفات الطلاب والمعلمين المعتمدة، والتدريب في المدرسة.",
      },
      signatures: "التوقيع",
      signFor: (who: string) => `عن ${who}`,
      providerShort: "داتابيت المحدودة",
      name: "الاسم",
      role: "الصفة",
      signature: "التوقيع",
      stamp: "الختم",
      date: "التاريخ",
    },
    invoice: {
      title: "بالقلم — فاتورة",
      details: "بيانات الفاتورة",
      number: "رقم الفاتورة",
      issued: "تاريخ الإصدار",
      due: "تاريخ الاستحقاق",
      to: "إلى",
      items: "التفاصيل",
      cols: ["#", "البيان", "الأساس", "النسبة", "المبلغ"],
      line: (n: number) => `اشتراك بالقلم — الدفعة ${ar(n)} من ٤`,
      basis: (students: string, parts: string) => `${students} طالبًا: ${parts}`,
      custom: "عقد خاص",
      minimum: (students: string) => `${students} طالبًا: الحد الأدنى السنوي (حتى ٢٥٠ طالبًا)`,
      total: "الإجمالي المستحق",
      payment: "طريقة الدفع",
      pay: (p: PayIn) =>
        p === "sar-bank"
          ? "يُدفع المبلغ بالريال السعودي، بتحويل بنكي إلى الحساب:"
          : "يُدفع المبلغ بالجنيه السوداني بسعر البنك يوم الدفع، عبر بنكك، إلى الحساب:",
      noAccount: "يُرسل رقم الحساب مع الفاتورة",
      ref: (no: string) => `اكتب رقم الفاتورة ${no} في خانة التعليق عند التحويل.`,
    },
    form: {
      school: "المدرسة",
      schoolName: "اسم المدرسة",
      signatory: "يوقّع عن المدرسة",
      subdomain: "العنوان (balqalam.com.)",
      students: "عدد الطلاب",
      start: "بداية الاشتراك",
      freeMonths: "أشهر مجانية",
      yearEnd: "نهاية العام الدراسي",
      payIn: "طريقة الدفع",
      payOptions: { "sar-bank": "ريال سعودي — تحويل بنكي", "sdg-bankak": "جنيه سوداني — بنكك" },
      customSAR: "المبلغ المتفق عليه (ريال)",
      bankAccount: "حساب التحويل",
      instalment: "الدفعة",
      issued: "تاريخ الفاتورة",
      download: "تنزيل PDF",
      heading: { contract: "العقد", invoice: "الفاتورة" },
    },
  },
  en: {
    page: (n: number, of: number) => `${n} of ${of}`,
    contract: {
      title: "Balqalam — Subscription Agreement",
      number: "Agreement no.",
      dated: "Date",
      parties: "Parties",
      first: "First party",
      second: "Second party",
      provider: "provider of the Balqalam platform (\u201cDatabayt\u201d).",
      school: "(the \u201cSchool\u201d).",
      licence: "Licence / register no.",
      preamble: "The parties, each with full capacity, agree that the School subscribes to the Balqalam platform on these terms:",
      terms: "Terms",
      termCols: ["#", "Term", "Text"],
      clauses: (c: Clause) =>
        [
          ["Service", "Databayt provides the School the whole Balqalam platform at the School's own address, with hosting, backups, updates, the mobile app and support, as set out in the Technical Annex (section 4)."],
          c.hasFree && ["Free period", `From ${c.start} to ${c.trialEnd} (${c.freeMonths}), at no cost.`],
          ["Term", `The agreement follows the school year: it runs from ${c.trialEnd} to ${c.yearEnd} and renews automatically for each following school year at the same prices unless either party gives written notice 30 days before it ends.`],
          [
            "Fees and minimum",
            c.custom
              ? `Above 1,000 students the School has its own fee: the year comes to ${c.total} at ${c.students} students.`
              : `${c.rate} SAR per student a year, all-in, with no tax added. The minimum fee is ${c.minimum} a year, which covers up to ${c.minStudents} students and is payable in full even with fewer students. Each student above ${c.minStudents} adds ${c.rate} SAR. ` +
                (c.atMinimum ? `The School has ${c.students} students today, so the year is the minimum: ${c.total}.` : `At ${c.students} students the year comes to ${c.total}.`),
          ],
          [
            "Payment",
            `Four equal instalments of 25% (${c.quarter}), the first on ${c.trialEnd} and the last on ${c.yearEnd}, as in the payment schedule (section 3). ` +
              (c.payIn === "sar-bank"
                ? "Paid in Saudi riyals by bank transfer to the account on the invoice."
                : "Paid in Sudanese pounds at the bank rate on the day, by Bankak, to the account on the invoice.") +
              " Above the minimum, each instalment counts the students enrolled on its due date.",
          ],
          ["Late payment", "If an instalment is more than 30 days late after written notice, Databayt may pause access until it is paid. The data is kept."],
          ["Data and confidentiality", "The School owns its data and can export it at any time. Databayt keeps it confidential, uses it only to provide the service and shares it with no one. It is kept while the agreement is in force and for 3 months after it ends so the School can export it; then it is deleted."],
          ["Intellectual property", "The platform and its software belong to Databayt; the School may use them for the term of the agreement. Content the School adds belongs to the School."],
          ["Liability", "Databayt's liability is capped at what the School paid in the 12 months before the claim and excludes indirect loss. Neither party is liable for delay caused by force majeure."],
          ["Termination", "The agreement ends at non-renewal; by written notice if a party breaches it and does not cure the breach within 30 days; or if an instalment is more than 60 days late after written notice. Instalments due before termination remain payable."],
          ["Disputes", "The parties will try to settle any dispute amicably within 30 days; failing that, it goes to the competent courts of Kigali under the laws of the Republic of Rwanda."],
          ["General", "This agreement and its Technical Annex are the whole agreement between the parties and may be amended only in writing signed by both. Notices go to the emails in section 1. Made in two copies; electronic signatures are valid."],
        ].filter(Boolean) as string[][],
      months: (n: number) => (n === 1 ? "one month" : `${n} months`),
      schedule: "Payment schedule",
      scheduleCols: ["#", "Due date", "Share", "Amount"],
      estimate: (min: string) => `Amounts on today's student count. The year is never less than the ${min} minimum.`,
      annex: {
        title: "Technical Annex",
        included: "Included",
        includedText:
          "Students and admission, attendance, timetable, grades and exams, fees and invoices, parents' app and portal, announcements and messages, LMS and live classes, reports; with the School's own address on balqalam.com, hosting, backups, monitoring, updates, security fixes and the mobile app.",
        support: "Support",
        supportText: "By WhatsApp and email, during working hours Sunday to Thursday.",
        supportCols: ["Priority", "First response", "Fix"],
        supportRows: [
          ["Critical: the platform is down", "2 hours", "24 hours"],
          ["Major: a core feature is failing", "1 working day", "3 working days"],
          ["Minor: a display error or a question", "2 working days", "Next scheduled update"],
        ],
        fair: "Live classes",
        fairText: (h: string) => `The School has ${h} of live classes a month (up to 250 students 100 h, up to 500 students 200 h, above that 400 h).`,
        hours: (h: string) => `${h} hours`,
        paid: "Quoted separately",
        paidText: "Custom features for one school, extra live-class hours, importing data beyond the standard student and teacher sheets, and on-site training.",
      },
      signatures: "Signatures",
      signFor: (who: string) => `For ${who}`,
      providerShort: "Databayt LTD",
      name: "Name",
      role: "Title",
      signature: "Signature",
      stamp: "Stamp",
      date: "Date",
    },
    invoice: {
      title: "Balqalam — Invoice",
      details: "Invoice details",
      number: "Invoice no.",
      issued: "Issued",
      due: "Due",
      to: "Bill to",
      items: "Details",
      cols: ["#", "Description", "Basis", "Share", "Amount"],
      line: (n: number) => `Balqalam subscription — instalment ${n} of 4`,
      basis: (students: string, parts: string) => `${students} students: ${parts}`,
      custom: "Own contract",
      minimum: (students: string) => `${students} students: the yearly minimum (up to 250)`,
      total: "Total due",
      payment: "How to pay",
      pay: (p: PayIn) =>
        p === "sar-bank"
          ? "Pay in Saudi riyals, by bank transfer to the account:"
          : "Pay in Sudanese pounds at the bank rate on the day, by Bankak, to the account:",
      noAccount: "Account number sent with this invoice",
      ref: (no: string) => `Write the invoice number ${no} in the transfer note.`,
    },
    form: {
      school: "School",
      schoolName: "School name",
      signatory: "Signs for the school",
      subdomain: "Address (.balqalam.com)",
      students: "Students",
      start: "Subscription start",
      freeMonths: "Free months",
      yearEnd: "School year ends",
      payIn: "Payment method",
      payOptions: { "sar-bank": "Saudi riyals — bank transfer", "sdg-bankak": "Sudanese pounds — Bankak" },
      customSAR: "Agreed amount (SAR)",
      bankAccount: "Transfer account",
      instalment: "Payment",
      issued: "Invoice date",
      download: "Download PDF",
      heading: { contract: "Contract", invoice: "Invoice" },
    },
  },
};
