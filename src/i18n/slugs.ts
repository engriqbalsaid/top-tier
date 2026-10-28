// Arabic URL segments. Arabic pages live at /ar/<arabic-path>; internally the
// app still routes by the English slugs, and src/proxy.ts rewrites between the
// two. Anything without an entry here keeps its English slug (so a new page
// still works), but `npm run i18n:check` reports it so an Arabic slug gets added.
export const arabicSegments: Record<string, string> = {
  // Sections
  services: "خدمات",
  about: "من-نحن",
  projects: "مشاريعنا",
  "maintenance-contracts": "عقود-الصيانة",
  contact: "اتصل-بنا",
  blog: "المدونة",
  "privacy-policy": "سياسة-الخصوصية",
  terms: "الشروط-والاحكام",

  // Services
  "ac-maintenance-repair": "صيانة-واصلاح-المكيفات",
  "ac-duct-cleaning": "تنظيف-مجاري-المكيفات",
  electrical: "اعمال-الكهرباء",
  plumbing: "اعمال-السباكة",
  painting: "خدمات-الدهانات",
  carpentry: "اعمال-النجارة",
  "water-heater": "سخانات-المياه",
  waterproofing: "العزل-المائي",
  tiling: "اعمال-البلاط",
  "gypsum-false-ceiling": "الجبس-والاسقف-المعلقة",
  "renovation-fit-out": "التجديد-والتجهيز",
  "water-tank-cleaning": "تنظيف-خزانات-المياه",
  "swimming-pool-maintenance": "صيانة-المسابح",
  "villa-maintenance": "صيانة-الفلل",
  "apartment-maintenance": "صيانة-الشقق",
  "commercial-maintenance": "الصيانة-التجارية",
  handyman: "عامل-صيانة-عامة",
  "property-maintenance": "صيانة-العقارات",
  "ac-cleaning": "تنظيف-المكيفات",
  "ac-installation": "تركيب-المكيفات",
  "leak-detection": "كشف-تسربات-المياه",
  "drain-cleaning": "تسليك-المجاري",
  "furniture-assembly": "تركيب-الاثاث",
  "move-in-move-out-maintenance": "صيانة-الانتقال-والتسليم",
  "holiday-home-maintenance": "صيانة-البيوت-السياحية",
  "emergency-maintenance": "الصيانة-الطارئة",
  "pest-control": "مكافحة-الحشرات",
  "deep-cleaning": "التنظيف-العميق",
  "sofa-carpet-cleaning": "تنظيف-الكنب-والسجاد",
  locksmith: "تركيب-واصلاح-الاقفال",
  "appliance-repair": "اصلاح-الاجهزة-المنزلية",
  "curtains-blinds": "تركيب-الستائر-والبرادي",
  "cctv-installation": "تركيب-كاميرات-المراقبة",
  "aluminium-glass": "اعمال-الالمنيوم-والزجاج",
  "studio-painting": "دهان-الاستوديو",
  "office-painting": "دهان-المكاتب",
  "commercial-painting": "دهان-المباني-التجارية",
  "spray-painting": "دهان-بالرش",
  "industrial-painting": "دهان-المنشآت-الصناعية",
  "exterior-painting": "دهان-الواجهات-الخارجية",
  "door-painting": "دهان-الابواب",
  "apartment-painting": "دهان-الشقق",
  "villa-painting": "دهان-الفلل",
  "wall-painting": "دهان-الجدران",
  "move-out-painting": "دهان-الاخلاء-والتسليم",

  // Sub-service pages
  "home-cctv-installation": "كاميرات-مراقبة-للمنازل",
  "shop-and-office-cctv": "كاميرات-مراقبة-للمحلات-والمكاتب",
  "cctv-cabling-and-power": "تمديد-كابلات-وطاقة-الكاميرات",
  "cctv-repair": "اصلاح-كاميرات-المراقبة",
  "ac-gas-refilling": "تعبئة-غاز-المكيفات",
  "central-ac-system-repair": "اصلاح-انظمة-التكييف-المركزي",
  "duct-cleaning-process": "تنظيف-مجاري-الهواء",
  "ac-diffuser-and-grille-cleaning": "تنظيف-فتحات-وشبكات-المكيف",
  "ducted-and-central-ac-systems": "انظمة-التكييف-المركزي-والمجاري",
  "ac-filter-and-drain-check": "فحص-فلاتر-وتصريف-المكيف",
  "split-ac-cleaning": "تنظيف-مكيف-سبليت",
  "outdoor-ac-unit-cleaning": "تنظيف-الوحدة-الخارجية-للمكيف",
  "ac-drain-line-clearing": "تسليك-تصريف-المكيف",
  "new-split-ac-installation": "تركيب-مكيف-سبليت-جديد",
  "ac-replacement": "استبدال-المكيفات",
  "outdoor-unit-mounting": "تثبيت-الوحدة-الخارجية-للمكيف",
  "ac-pipework-and-electrical": "انابيب-وتوصيلات-كهرباء-المكيف",
  "bathroom-fittings-installation": "تركيب-تجهيزات-الحمام",
  "water-pressure-correction": "معالجة-ضغط-المياه",
  "hidden-pipe-leaks": "تسربات-الانابيب-المخفية",
  "bathroom-leak-investigation": "فحص-تسرب-الحمام",
  "roof-and-balcony-leaks": "تسربات-الاسطح-والبلكونات",
  "ceiling-leak-tracing": "تتبع-تسرب-الاسقف",
  "kitchen-sink-unblocking": "تسليك-مغسلة-المطبخ",
  "bathroom-and-shower-drains": "مصارف-الحمام-والدش",
  "floor-drain-cleaning": "تنظيف-مصارف-الارضيات",
  "drain-pipe-repairs": "اصلاح-انابيب-الصرف",
  "distribution-board-repair": "اصلاح-لوحة-التوزيع",
  "socket-and-switch-replacement": "استبدال-المقابس-والمفاتيح",
  "panel-wiring-and-circuit-repair": "اصلاح-اسلاك-اللوحة-والدوائر",
  "home-rewiring": "اعادة-تمديد-كهرباء-المنزل",
  "water-heater-installation": "تركيب-سخانات-المياه",
  "water-heater-repair": "اصلاح-سخانات-المياه",
  "thermostat-and-element-replacement": "استبدال-الثرموستات-والعنصر-الحراري",
  "descaling-and-maintenance": "ازالة-الترسبات-وصيانة-السخان",
  "roof-waterproofing": "عزل-الاسطح",
  "bathroom-and-wet-area-waterproofing": "عزل-الحمامات-والمناطق-الرطبة",
  "balcony-and-terrace-waterproofing": "عزل-البلكونات-والتراسات",
  "crack-repair-and-sealing": "اصلاح-الشقوق-والاحكام",
  "floor-tile-installation": "تركيب-بلاط-الارضيات",
  "wall-tiling": "تبليط-الجدران",
  "grouting-and-re-grouting": "ترويب-واعادة-ترويب-البلاط",
  "tile-replacement-and-repair": "استبدال-واصلاح-البلاط",
  "false-ceiling-design-and-installation": "تصميم-وتركيب-الاسقف-المعلقة",
  "gypsum-partitions": "قواطع-الجبس",
  "cove-and-recessed-lighting": "اضاءة-الكوف-والاضاءة-المدفونة",
  "ceiling-repair-after-leaks": "اصلاح-الاسقف-بعد-التسربات",
  "partitions-and-layout-changes": "القواطع-وتغيير-التوزيع",
  "workstation-and-fit-out-installation": "تركيب-محطات-العمل-والتجهيز",
  "flooring-and-finishing": "الارضيات-والتشطيبات",
  "reception-and-lounge-areas": "مناطق-الاستقبال-والانتظار",
  "kitchen-deep-cleaning": "التنظيف-العميق-للمطبخ",
  "bathroom-deep-cleaning": "التنظيف-العميق-للحمام",
  "move-in-move-out-cleaning": "تنظيف-الانتقال-والتسليم",
  "post-renovation-cleaning": "تنظيف-ما-بعد-التجديد",
  "sofa-cleaning": "تنظيف-الكنب",
  "carpet-rug-cleaning": "تنظيف-السجاد-والموكيت",
  "mattress-cleaning": "تنظيف-المراتب",
  "stain-odour-treatment": "ازالة-البقع-والروائح",
  "cockroach-ant-control": "مكافحة-الصراصير-والنمل",
  "bed-bug-treatment": "معالجة-بق-الفراش",
  "rodent-control": "مكافحة-القوارض",
  "office-commercial-pest-control": "مكافحة-الافات-للمكاتب-والمحلات",
  "washing-machine-repair": "اصلاح-الغسالات",
  "dishwasher-repair": "اصلاح-غسالات-الصحون",
  "fridge-freezer-repair": "اصلاح-الثلاجات-والفريزر",
  "oven-cooker-repair": "اصلاح-الافران-والطباخات",
  "lock-repair": "اصلاح-الاقفال",
  "lock-replacement": "استبدال-الاقفال",
  "lock-change-after-moving-in": "تغيير-الاقفال-بعد-الانتقال",
  "handles-latches-hinges": "المقابض-والمزاليج-والمفصلات",
  "curtain-track-rod-fitting": "تركيب-سكك-وقضبان-الستائر",
  "blinds-installation": "تركيب-البرادي",
  "curtain-hanging": "تعليق-الستائر",
  "remove-refit-curtains-blinds": "فك-واعادة-تركيب-الستائر",
  "sliding-door-window-repair": "اصلاح-الابواب-والنوافذ-المنزلقة",
  "glass-replacement": "استبدال-الزجاج",
  "shower-screens-mirrors": "حواجز-الدش-والمرايا",
  "glass-partitions": "القواطع-الزجاجية",
  "door-repair-adjustment": "اصلاح-وضبط-الابواب",
  "cabinet-wardrobe-repair": "اصلاح-الخزائن-والدواليب",
  "custom-shelving-partitions": "الارفف-والقواطع-حسب-الطلب",
  "beds-wardrobes-assembly": "تركيب-الاسرة-والدواليب",
  "desks-office-furniture-assembly": "تركيب-المكاتب-واثاث-المكاتب",
  "shelving-tv-unit-assembly": "تركيب-الارفف-ووحدات-التلفزيون",
  "furniture-wall-fixing": "تثبيت-الاثاث-بالجدار",
  "door-fittings-repair": "اصلاح-الابواب-وملحقاتها",
  "small-plumbing-fixes": "اصلاحات-السباكة-البسيطة",
  "sockets-lights": "المقابس-والاضاءة",
  "rooftop-tank-cleaning": "تنظيف-خزانات-الاسطح",
  "ground-underground-tank-cleaning": "تنظيف-الخزانات-الارضية-والمدفونة",
  "villa-water-tank-cleaning": "تنظيف-خزانات-مياه-الفلل",
  "tank-lid-fitting-repairs": "اصلاح-اغطية-وملحقات-الخزانات",
  "pool-cleaning": "تنظيف-المسابح",
  "water-testing-balancing": "فحص-وموازنة-مياه-المسبح",
  "pump-filter-maintenance": "صيانة-مضخة-وفلتر-المسبح",
  "regular-villa-pool-care": "العناية-الدورية-بمسابح-الفلل",
  "villa-ac-electrical-checks": "فحص-التكييف-والكهرباء-في-الفلل",
  "villa-exterior-upkeep": "صيانة-الواجهات-الخارجية-للفلل",
  "apartment-ac-servicing": "صيانة-تكييف-الشقق",
  "apartment-plumbing-electrical": "سباكة-وكهرباء-الشقق",
  "remote-owner-coordination": "التنسيق-مع-الملاك-خارج-الدولة",
  "office-ac-electrical-maintenance": "صيانة-التكييف-والكهرباء-للمكاتب",
  "workspace-it-equipment-care": "العناية-بمساحات-العمل-والمعدات",
  "out-of-hours-scheduled-work": "اعمال-مجدولة-خارج-اوقات-العمل",
  "multi-floor-coordination": "تنسيق-الصيانة-متعددة-الطوابق",
  "refresh-touch-ups": "التجديد-واللمسات-النهائية",
  "ac-plumbing-checks": "فحص-التكييف-والسباكة",
  "fittings-small-repairs": "التركيبات-والاصلاحات-الصغيرة",
  "between-guest-repairs": "اصلاحات-ما-بين-الضيوف",
  "ac-care-for-rentals": "العناية-بتكييف-الوحدات-المؤجرة",
  "owner-inspections": "فحوصات-الملاك",
  "villa-apartment-care": "العناية-بالفلل-والشقق-المؤجرة",
  "urgent-repairs": "اصلاحات-عاجلة",

  // Areas
  "downtown-dubai": "وسط-مدينة-دبي",
  "dubai-marina": "دبي-مارينا",
  "jumeirah-beach-residence": "جميرا-بيتش-ريزيدنس",
  "business-bay": "الخليج-التجاري",
  "jumeirah-village-circle": "قرية-جميرا-الدائرية",
  "arabian-ranches": "اربيان-رانشز",
  "dubai-hills-estate": "دبي-هيلز-استيت",
  "al-barsha": "البرشاء",
  mirdif: "مردف",
  "jumeirah-lake-towers": "ابراج-بحيرات-جميرا",
  "the-springs-and-the-meadows": "السبرينغز-والميدوز",
  "emirates-hills": "ايمرتس-هيلز",
  "dubai-silicon-oasis": "واحة-دبي-للسيليكون",
  "palm-jumeirah": "نخلة-جميرا",
  "al-barari": "البراري",
  "motor-city": "مدينة-السيارات",
  "damac-hills": "داماك-هيلز",
  "international-city": "المدينة-العالمية",
  jumeirah: "جميرا",
  deira: "ديرة",
  "bur-dubai": "بر-دبي",

  // Blog posts
  "signs-your-water-tank-needs-cleaning": "علامات-حاجة-خزان-المياه-الى-التنظيف",
  "why-is-my-ac-not-cooling": "لماذا-لا-يبرد-المكيف",
  "split-ac-leaking-water-indoor-unit": "تسرب-الماء-من-المكيف-السبليت",
  "ceiling-water-leak-dubai-apartment": "تسرب-المياه-من-السقف-في-شقة-بدبي",
  "move-out-painting-dubai": "دهان-ما-قبل-الانتقال-في-دبي",
  "water-heater-leaking-from-bottom": "سخان-المياه-يتسرب-من-الاسفل",
  "split-ac-not-cooling-fan-running": "المكيف-السبليت-لا-يبرد-والمروحة-تعمل",
};

const englishFromArabic: Record<string, string> = Object.fromEntries(
  Object.entries(arabicSegments).map(([english, arabic]) => [arabic, english])
);

const SERVICES_AR = arabicSegments.services;

function decode(segment: string) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

// "/services/painting" -> "/خدمات-الدهانات/خدمات" and
// "/services/painting/dubai-marina" -> "/خدمات-الدهانات/دبي-مارينا/خدمات"
// (service pages put the "services" word last in Arabic URLs).
// Other paths map segment by segment; unmapped segments stay as they are.
export function toArabicPath(path: string): string {
  const parts = path.split("/").filter(Boolean);
  const mapped = parts.map((segment) => arabicSegments[segment] ?? segment);
  if (parts[0] === "services" && parts.length > 1) {
    return `/${[...mapped.slice(1), SERVICES_AR].join("/")}`;
  }
  return path.endsWith("/") && path !== "/" ? `/${mapped.join("/")}/` : `/${mapped.join("/")}`;
}

// Reverse of toArabicPath; accepts raw or percent-encoded Arabic.
export function toEnglishPath(path: string): string {
  const parts = path.split("/").filter(Boolean).map(decode);
  if (parts.length > 1 && parts[parts.length - 1] === SERVICES_AR) {
    return `/${["services", ...parts.slice(0, -1).map((p) => englishFromArabic[p] ?? p)].join("/")}`;
  }
  const mapped = parts.map((p) => englishFromArabic[p] ?? p);
  return path.endsWith("/") && path !== "/" ? `/${mapped.join("/")}/` : `/${mapped.join("/")}`;
}
