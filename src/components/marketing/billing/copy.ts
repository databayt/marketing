// Contract and invoice wording, Arabic first. Mirrors the contract in hogwarts
// content/docs-*/contract.mdx — keep the two in step.
// Price: kun D-20261129-pricing-minimum-quarters.

import type { Lang, PayIn } from "./terms";

export interface Clause {
  start: string;
  trialEnd: string; // the day billing starts (the end of the free period, or the start)
  firstDue: string; // the first instalment: the last day of the month billing starts
  lastDue: string; // the fourth, three months later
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
      dated: "تاريخ السريان",
      parties: "الطرفان",
      first: "الطرف الأول",
      second: "الطرف الثاني",
      provider: "مزوّد منصة بالقلم، ويُشار إليه بـ«داتابيت».",
      school: "ويُشار إليه بـ«المدرسة».",
      licence: "رقم الترخيص / السجل",
      preamble: "أُبرم هذا العقد بين الطرفين أعلاه، وهما بكامل الأهلية المعتبرة شرعًا ونظامًا، واتفقا على أن تشترك المدرسة في منصة بالقلم وفق البنود التالية:",
      terms: "البنود",
      termCols: ["#", "البند", "النص"],
      clauses: (c: Clause) =>
        [
          ["محل العقد", "تمنح داتابيت المدرسة حقًا غير حصري وغير قابل للتنازل في استخدام منصة بالقلم خدمةً مستضافة على عنوانها الخاص طوال مدة العقد، شاملةً الاستضافة والنسخ الاحتياطي والتحديثات وإصلاحات الأمان وتطبيق الجوال والدعم الفني، وفق الملحق الفني (القسم ٤)."],
          c.hasFree && ["الفترة المجانية", `من ${c.start} حتى ${c.trialEnd} (${c.freeMonths}) دون أي مقابل.`],
          ["المدة والتجديد", `يسري هذا العقد من ${c.start} حتى نهاية العام الدراسي في ${c.yearEnd}، ويتجدد تلقائيًا لكل عام دراسي تالٍ بالشروط نفسها ما لم يُخطر أحد الطرفين الآخر كتابيًا بعدم التجديد قبل ٣٠ يومًا على الأقل من نهاية العام الجاري.`],
          [
            "الرسوم والحد الأدنى",
            c.custom
              ? `للمدرسة فوق ١٬٠٠٠ طالب رسوم خاصة: ${c.total} في العام عند ${c.students} طالبًا، ثابتة طوال مدة العقد.`
              : `${c.rate} ريالًا عن كل طالب في العام، شاملةً جميع الخدمات ودون أي ضريبة مضافة. الحد الأدنى للرسوم السنوية ${c.minimum}، ويغطي حتى ${c.minStudents} طالب، ويُستحق كاملًا ولو قلّ عدد الطلاب عن ذلك، ويُضاف ${c.rate} ريالًا عن كل طالب يزيد على ${c.minStudents}. ` +
                (c.atMinimum
                  ? `عدد طلاب المدرسة عند التوقيع ${c.students} طالبًا، فتكون الرسوم السنوية الحد الأدنى: ${c.total}.`
                  : `عدد طلاب المدرسة عند التوقيع ${c.students} طالبًا، فتكون الرسوم السنوية ${c.total}.`) +
                " والأسعار ثابتة طوال مدة العقد.",
          ],
          [
            "الدفع",
            `تُسدَّد الرسوم السنوية على أربعة أقساط شهرية متتالية ومتساوية، قيمة كل قسط ٢٥٪ (${c.quarter})، يُستحق كلٌّ منها في آخر يوم من شهره، من ${c.firstDue} حتى ${c.lastDue}، وفق جدول الدفعات (القسم ٣). تُصدر داتابيت فاتورة لكل قسط قبل استحقاقه بسبعة أيام على الأقل. ` +
              (c.payIn === "sar-bank"
                ? "يُدفع بالريال السعودي بتحويل بنكي إلى الحساب المبيّن في الفاتورة، ويتحمّل المحوِّل رسوم التحويل."
                : "يُدفع بالجنيه السوداني بسعر البنك يوم الدفع، عبر بنكك، إلى الحساب المبيّن في الفاتورة.") +
              " وإذا زاد عدد الطلاب على الحد الأدنى يُحسب كل قسط بعدد الطلاب المسجّلين يوم استحقاقه.",
          ],
          ["التأخر في السداد", "إذا لم يُسدَّد قسط خلال ٣٠ يومًا من إخطار كتابي، يجوز لداتابيت تعليق الوصول إلى المنصة حتى السداد، مع بقاء بيانات المدرسة محفوظة كاملة."],
          ["التزامات المدرسة", "تقدّم المدرسة عددًا صحيحًا لطلابها المسجّلين، وتحافظ على سرية بيانات دخول مستخدميها وتتحمّل مسؤولية ما يجري عبر حساباتها، وتستخدم المنصة استخدامًا مشروعًا، وتحصل على الموافقات اللازمة لإدخال البيانات الشخصية للطلاب وأولياء أمورهم."],
          ["حماية البيانات والسرية", "بيانات المدرسة ملك لها وهي المسؤولة عنها، وتعالجها داتابيت نيابةً عنها لتقديم الخدمة فقط، بتدابير أمنية تقنية وتنظيمية مناسبة، ولا تبيعها ولا تفصح عنها لأي طرف ثالث إلا بما يقتضيه القانون. تُخطر داتابيت المدرسة بأي اختراق يمسّ بياناتها خلال ٧٢ ساعة من علمها به. ويلتزم كل طرف بسرية معلومات الآخر أثناء العقد وبعد انتهائه. للمدرسة تصدير بياناتها في أي وقت وخلال ٩٠ يومًا من انتهاء العقد، ثم تُحذف."],
          ["الملكية الفكرية", "المنصة وبرمجياتها وتطويراتها ملك لداتابيت، ولا ينتقل منها إلى المدرسة إلا حق الاستخدام الوارد في البند ١. والمحتوى والبيانات التي تضيفها المدرسة ملك لها."],
          ["الضمان وحدود المسؤولية", "تقدّم داتابيت الخدمة بعناية ومهنية وفق الملحق الفني، دون أي ضمانات أخرى صريحة أو ضمنية. لا تتجاوز مسؤولية أي طرف إجمالي الرسوم المدفوعة خلال الاثني عشر شهرًا السابقة للمطالبة، ولا يُسأل أيٌّ منهما عن الأضرار غير المباشرة أو التبعية، ولا تسري هذه الحدود على الرسوم المستحقة ولا على الإخلال بالسرية. ولا يُسأل أي طرف عن إخلال سببه قوة قاهرة."],
          ["الإنهاء", "لأي طرف إنهاء العقد بإخطار كتابي إذا أخلّ الآخر إخلالًا جوهريًا ولم يعالجه خلال ٣٠ يومًا من إخطاره، ولداتابيت إنهاؤه إذا تأخر قسط أكثر من ٦٠ يومًا بعد إخطار كتابي. تبقى الأقساط المستحقة قبل الإنهاء واجبة السداد، وتظل أحكام البيانات والسرية والملكية الفكرية وحدود المسؤولية والنزاعات سارية بعد انتهائه."],
          ["القانون والنزاعات", "يخضع هذا العقد لقوانين جمهورية رواندا. يسعى الطرفان إلى حل أي نزاع وديًا خلال ٣٠ يومًا من إخطار أحدهما الآخر به، فإن تعذّر يُحال إلى المحاكم المختصة في كيغالي."],
          ["أحكام عامة", "هذا العقد وملحقه الفني هو الاتفاق الكامل بين الطرفين ويحلّ محل أي تفاهم سابق، ولا يُعدَّل إلا كتابيًا بتوقيعهما، ولا يجوز لأي طرف التنازل عنه دون موافقة كتابية من الآخر. بطلان أي حكم لا يمسّ بقية الأحكام، وتأخر أي طرف في ممارسة حق لا يُعدّ تنازلًا عنه. تُرسل الإخطارات إلى البريد الإلكتروني المبيّن في القسم ١. حُرّر العقد بالعربية والإنجليزية من نسختين، ويُعتمد النص العربي عند الاختلاف، والتوقيع الإلكتروني معتمد."],
        ].filter(Boolean) as string[][],
      months: (n: number) => (n === 1 ? "شهر واحد" : n === 2 ? "شهران" : n <= 10 ? `${ar(n)} أشهر` : `${ar(n)} شهرًا`),
      schedule: "جدول الدفعات",
      scheduleCols: ["#", "تاريخ الاستحقاق", "النسبة", "المبلغ"],
      estimate: (min: string) => `يُستحق كل قسط في آخر يوم من شهره. المبالغ بعدد الطلاب عند التوقيع، ولا تقل الرسوم السنوية عن الحد الأدنى ${min}.`,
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
      dated: "Effective date",
      parties: "Parties",
      first: "First party",
      second: "Second party",
      provider: "provider of the Balqalam platform (\u201cDatabayt\u201d).",
      school: "(the \u201cSchool\u201d).",
      licence: "Licence / register no.",
      preamble: "This agreement is made between the parties above, each with full legal capacity, who agree that the School subscribes to the Balqalam platform on the following terms:",
      terms: "Terms",
      termCols: ["#", "Term", "Text"],
      clauses: (c: Clause) =>
        [
          ["Subject", "Databayt grants the School a non-exclusive, non-transferable right to use the Balqalam platform as a hosted service at the School's own address for the term, with hosting, backups, updates, security fixes, the mobile app and support, as set out in the Technical Annex (section 4)."],
          c.hasFree && ["Free period", `From ${c.start} to ${c.trialEnd} (${c.freeMonths}), at no cost.`],
          ["Term and renewal", `This agreement takes effect on ${c.start} and runs to the end of the school year on ${c.yearEnd}. It renews automatically for each following school year on the same terms unless either party gives written notice of non-renewal at least 30 days before the current year ends.`],
          [
            "Fees and minimum",
            c.custom
              ? `Above 1,000 students the School has its own fee: ${c.total} a year at ${c.students} students, fixed for the term.`
              : `${c.rate} SAR per student a year, covering every service, with no VAT or other tax added. The minimum annual fee is ${c.minimum}, which covers up to ${c.minStudents} students and is payable in full even with fewer; each student above ${c.minStudents} adds ${c.rate} SAR. ` +
                (c.atMinimum
                  ? `The School has ${c.students} students at signing, so the annual fee is the minimum: ${c.total}.`
                  : `The School has ${c.students} students at signing, so the annual fee is ${c.total}.`) +
                " Prices are fixed for the term.",
          ],
          [
            "Payment",
            `The annual fee is paid in four equal consecutive monthly instalments of 25% (${c.quarter}), each due on the last day of its month, from ${c.firstDue} to ${c.lastDue}, as in the payment schedule (section 3). Databayt issues an invoice for each instalment at least 7 days before it falls due. ` +
              (c.payIn === "sar-bank"
                ? "Payment is in Saudi riyals by bank transfer to the account on the invoice; transfer charges are borne by the sender."
                : "Payment is in Sudanese pounds at the bank rate on the day, by Bankak, to the account on the invoice.") +
              " Above the minimum, each instalment counts the students enrolled on its due date.",
          ],
          ["Late payment", "If an instalment remains unpaid 30 days after written notice, Databayt may suspend access until it is paid. The School's data is kept intact."],
          ["School's obligations", "The School gives an accurate count of enrolled students, keeps its users' credentials confidential and is responsible for activity on its accounts, uses the platform lawfully, and obtains the consents required to enter the personal data of students and parents."],
          ["Data protection and confidentiality", "The School owns and controls its data; Databayt processes it on the School's behalf only to provide the service, under appropriate technical and organisational security measures, and neither sells it nor discloses it to any third party except as the law requires. Databayt notifies the School of any breach affecting its data within 72 hours of becoming aware of it. Each party keeps the other's confidential information confidential during and after the agreement. The School may export its data at any time and for 90 days after the agreement ends; it is then deleted."],
          ["Intellectual property", "The platform, its software and its improvements belong to Databayt; nothing passes to the School beyond the right of use in term 1. Content and data the School adds belong to the School."],
          ["Warranty and liability", "Databayt provides the service with reasonable skill and care, in line with the Technical Annex, and gives no other warranty, express or implied. Each party's total liability is capped at the fees paid in the 12 months before the claim, and neither is liable for indirect or consequential loss; these limits do not apply to fees due or to a breach of confidentiality. Neither party is liable for failure caused by force majeure."],
          ["Termination", "Either party may terminate by written notice if the other commits a material breach and does not remedy it within 30 days of notice; Databayt may terminate if an instalment is more than 60 days overdue after written notice. Instalments due before termination remain payable, and the data, confidentiality, intellectual-property, liability and dispute terms survive it."],
          ["Governing law and disputes", "This agreement is governed by the laws of the Republic of Rwanda. The parties will try to settle any dispute amicably within 30 days of one notifying the other; failing that, it goes to the competent courts of Kigali."],
          ["General", "This agreement and its Technical Annex are the entire agreement between the parties and supersede any earlier understanding. It may be amended only in writing signed by both, and neither party may assign it without the other's written consent. If a provision is invalid the rest stands, and a delay in exercising a right is not a waiver of it. Notices go to the emails in section 1. Made in Arabic and English, in two copies; the Arabic text prevails in a conflict, and electronic signatures are valid."],
        ].filter(Boolean) as string[][],
      months: (n: number) => (n === 1 ? "one month" : `${n} months`),
      schedule: "Payment schedule",
      scheduleCols: ["#", "Due date", "Share", "Amount"],
      estimate: (min: string) => `Each instalment falls due on the last day of its month. Amounts use the student count at signing; the annual fee is never below the ${min} minimum.`,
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
