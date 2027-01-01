import { previousPublicSlugs, publicServiceSlugs } from "./public-paths";
import { ALL_AREAS, movedAreaPage } from "../lib/service-area-rules";

// Arabic URL segments. Arabic pages live at /ar/<arabic-path>; internally the
// app still routes by the English slugs, and src/proxy.ts rewrites between the
// two. Anything without an entry here keeps its English slug (so a new page
// still works), but `npm run i18n:check` reports it so an Arabic slug gets added.
export const arabicSegments: Record<string, string> = {
  // Area hub pages (/areas/<slug>, src/lib/area-hubs.ts)
  areas: "المناطق",
  "meydan-maintenance-services": "خدمات-الصيانة-في-ميدان",
  "painting-services-palm-jumeirah": "خدمات-الدهان-في-نخلة-جميرا",
  "downtown-dubai-maintenance-services": "خدمات-الصيانة-في-وسط-مدينة-دبي",
  // Sections
  services: "خدمات",
  about: "من-نحن",
  projects: "مشاريعنا",
  "maintenance-contracts": "عقود-الصيانة",
  contact: "اتصل-بنا",
  blog: "المدونة",
  "job-videos": "فيديوهات-الاعمال",
  // Job video watch pages (/job-videos/<slug>, src/lib/service-videos.ts)
  "water-tank-flushing-dubai": "شطف-خزان-المياه-في-دبي",
  "water-tank-pump-out-dubai": "سحب-مياه-الخزان-بالمضخة-في-دبي",
  "bathroom-tile-grouting-dubai": "ترويب-بلاط-الحمام-في-دبي",
  "ceiling-cornice-painting-dubai": "دهان-السقف-والكورنيش-في-دبي",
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
  "epoxy-flooring": "ارضيات-الايبوكسي",
  "furniture-painting": "دهان-الاثاث",
  "thermostat-installation": "تركيب-ثرموستات-المكيف",
  "ceiling-access-panels": "فتحات-صيانة-الاسقف",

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
  "villa-duct-cleaning": "تنظيف-مجاري-مكيفات-الفلل",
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
  "ceiling-touch-up-painting": "دهان-الاسقف-والترميمات-البسيطة",
  "decorative-feature-walls": "جدران-الاكسنت-والديكور",
  "wall-repair-crack-filling": "اصلاح-الجدران-وسد-الشقوق",
  "feature-wall-painting": "دهان-جدار-مميز",
  "single-wall-repaint": "اعادة-دهان-جدار-واحد",
  "room-wall-painting": "دهان-جدران-الغرفة",
  "crack-patch-repair": "اصلاح-الشقوق-والترقيعات",
  "full-apartment-repaint": "اعادة-دهان-الشقة-بالكامل",
  "single-room-feature-walls": "دهان-غرفة-واحدة-والجدران-المميزة",
  "ceiling-stain-repainting": "اعادة-دهان-الاسقف-والبقع",
  "pre-tenancy-apartment-repaint": "اعادة-دهان-الشقة-قبل-التاجير",
  "villa-interior-repaint": "اعادة-دهان-داخل-الفيلا",
  "double-height-staircase-painting": "دهان-الارتفاعات-المزدوجة-والسلالم",
  "studio-apartment-repaint": "اعادة-دهان-الاستوديو",
  "between-tenancy-touch-ups": "لمسات-ما-بين-المستأجرين",
  "art-photo-yoga-studio-walls": "جدران-استوديوهات-الفن-والتصوير-واليوغا",
  "feature-wall-in-a-studio": "جدار-مميز-في-الاستوديو",
  "full-move-out-repaint": "اعادة-الدهان-الكامل-عند-الاخلاء",
  "marks-scuff-touch-ups": "لمسات-الخدوش-والعلامات",
  "between-tenancy-repaint": "اعادة-الدهان-بين-الايجارات",
  "handover-inspection-prep": "التحضير-لجولة-التسليم",
  "reception-meeting-room-painting": "دهان-الاستقبال-وغرف-الاجتماعات",
  "open-plan-floor-painting": "دهان-الطوابق-المفتوحة",
  "private-office-corridor-painting": "دهان-المكاتب-الخاصة-والممرات",
  "pre-handover-office-repaint": "اعادة-دهان-المكتب-قبل-التسليم",
  "shop-showroom-painting": "دهان-المحلات-والمعارض",
  "restaurant-cafe-painting": "دهان-المطاعم-والمقاهي",
  "clinic-office-painting": "دهان-العيادات-والمكاتب",
  "frontage-exterior-walls-painting": "دهان-الواجهات-والجدران-الخارجية",
  "door-cabinet-spraying": "رش-الابواب-والخزائن",
  "wall-ceiling-spraying": "رش-الجدران-والاسقف",
  "railing-metalwork-spraying": "رش-الدرابزين-والاعمال-المعدنية",
  "furniture-joinery-spraying": "رش-الاثاث-والنجارة",
  "warehouse-wall-ceiling-painting": "دهان-جدران-واسقف-المستودعات",
  "steel-frame-railing-painting": "دهان-الهياكل-الفولاذية-والدرابزين",
  "workshop-unit-repaint": "اعادة-دهان-الورش-والوحدات",
  "industrial-handover-repaint": "اعادة-الدهان-الصناعي-قبل-التسليم",
  "villa-exterior-repaint": "اعادة-دهان-الواجهة-الخارجية-للفيلا",
  "boundary-wall-painting": "دهان-الاسوار-الخارجية",
  "balcony-parapet-painting": "دهان-البلكونات-وحواجزها",
  "crack-render-repair": "اصلاح-الشقوق-واللياسة-الخارجية",
  "interior-door-painting": "دهان-الابواب-الداخلية",
  "entrance-door-painting": "دهان-باب-المدخل",
  "frames-skirting-painting": "دهان-الاطارات-والوزرات",
  "cabinet-front-painting": "دهان-واجهات-الخزائن",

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
  "dubai-harbour": "دبي-هاربر",
  "al-sufouh": "الصفوح",
  "city-walk": "سيتي-ووك",
  "al-wasl": "الوصل",
  "jumeirah-village-triangle": "مثلث-قرية-جميرا",
  "al-furjan": "الفرجان",
  "jumeirah-park": "جميرا-بارك",
  "jumeirah-islands": "جزر-جميرا",
  "arjan": "أرجان",
  "dubai-sports-city": "مدينة-دبي-الرياضية",
  "dubai-studio-city": "مدينة-دبي-للاستوديوهات",
  "the-lakes": "البحيرات",
  "jumeirah-golf-estates": "جميرا-جولف-استيتس",
  "tilal-al-ghaf": "تلال-الغاف",
  "dubai-media-city": "مدينة-دبي-للإعلام",
  "al-quoz": "القوز",
  "jebel-ali": "جبل-علي",
  "dubai-production-city": "مدينة-دبي-للإنتاج",
  "dubai-investment-park": "مجمع-دبي-للاستثمار",
  "dubai-world-central": "دبي-وورلد-سنترال",
  "dubai-festival-city": "دبي-فستيفال-سيتي",
  "the-gardens": "ذا-جاردنز",

  // Blog posts
  "signs-your-water-tank-needs-cleaning": "علامات-حاجة-خزان-المياه-الى-التنظيف",
  "why-is-my-ac-not-cooling": "لماذا-لا-يبرد-المكيف",
  "split-ac-leaking-water-indoor-unit": "تسرب-الماء-من-المكيف-السبليت",
  "ceiling-water-leak-dubai-apartment": "تسرب-المياه-من-السقف-في-شقة-بدبي",
  "move-out-painting-dubai": "دهان-ما-قبل-الانتقال-في-دبي",
  "floor-drain-smell-dubai": "رائحة-مصرف-الارضية-في-دبي",
  "move-out-repairs-dubai": "اصلاحات-ما-قبل-الانتقال-في-دبي",
  "heavy-rain-home-checklist-dubai": "قائمة-تجهيز-المنزل-للامطار-الغزيرة-في-دبي",
  "leaving-home-empty-holidays-dubai": "ترك-المنزل-فارغا-في-العطلات-في-دبي",
  "damp-condensation-mould-dubai-apartment": "الرطوبة-والتكثف-والعفن-في-شقق-دبي",
  "holiday-home-turnaround-checklist-dubai": "صيانة-بيوت-العطلات-بين-الضيوف-في-دبي",
  "year-end-landlord-maintenance-checklist-dubai": "قائمة-صيانة-نهاية-العام-للملاك-في-دبي",
  "refresh-kitchen-bathroom-without-renovation-dubai": "تجديد-المطبخ-والحمام-دون-ترميم-كامل-في-دبي",
  "washing-machine-not-draining-dubai": "الغسالة-لا-تصرف-المياه-في-دبي",
  "wall-cracks-before-painting-dubai": "شقوق-الجدران-قبل-الدهان-في-دبي",
  "roof-waterproofing-signs-dubai": "علامات-حاجة-السطح-للعزل-المائي-في-دبي",
  "curtains-or-blinds-dubai": "الستائر-ام-البرادي-في-دبي",
  "painting-old-furniture-dubai": "دهان-الاثاث-القديم-في-دبي",
  "washing-machine-repair-or-replace-dubai": "اصلاح-الغسالة-ام-استبدالها-في-دبي",
  "underground-water-tank-cleaning-after-rain-dubai": "تنظيف-الخزان-الارضي-بعد-الامطار-في-دبي",
  "ac-thermostat-not-working-dubai": "ثرموستات-المكيف-لا-يعمل-في-دبي",
  "why-epoxy-flooring-peels-dubai": "لماذا-تتقشر-ارضيات-الايبوكسي-في-دبي",
  "pool-losing-water-evaporation-or-leak-dubai": "مسبح-يفقد-الماء-تبخر-ام-تسرب-في-دبي",
  "signs-home-needs-rewiring-dubai": "علامات-حاجة-المنزل-لاعادة-تمديد-الاسلاك-في-دبي",
  "gypsum-partition-or-block-wall-dubai": "قاطع-الجبس-ام-الجدار-البلوك-في-دبي",
  "water-heater-leaking-from-bottom": "سخان-المياه-يتسرب-من-الاسفل",
  "split-ac-not-cooling-fan-running": "المكيف-السبليت-لا-يبرد-والمروحة-تعمل",
  "roof-waterproofing-dubai": "العزل-المائي-للاسطح-في-دبي",
  "pool-maintenance-checklist-dubai-villa": "قائمة-صيانة-مسبح-الفيلا-في-دبي",
  "how-often-clean-ac-ducts-dubai": "كم-مرة-يجب-تنظيف-مجاري-المكيفات-في-دبي",
  "50-or-80-litre-water-heater": "سخان-مياه-50-او-80-لتر",
  "villa-maintenance-checklist-dubai": "قائمة-صيانة-الفلل-في-دبي",
  "hard-water-dubai-taps-heaters": "المياه-العسرة-في-دبي-والحنفيات-والسخانات",
  "how-to-choose-handyman-dubai": "كيف-تختار-عامل-صيانة-موثوقا-في-دبي",
  "why-doors-stick-swell-dubai": "لماذا-تنتفخ-الابواب-وتعلق-في-دبي",
  "why-does-my-breaker-keep-tripping": "لماذا-يفصل-القاطع-الكهربائي-باستمرار",
  "bathroom-waterproofing-dubai": "العزل-المائي-للحمامات-في-دبي",
  "water-leak-detection-hidden-leaks-dubai": "كشف-تسربات-المياه-الخفية-في-دبي",
  "water-heater-repair-dubai-common-faults": "اصلاح-سخان-المياه-في-دبي-6-اعطال-شائعة",
  "annual-maintenance-contract-dubai": "عقد-الصيانة-السنوي-في-دبي",
  "apartment-handover-checklist-dubai": "قائمة-فحص-استلام-الشقة-في-دبي",
  "gypsum-false-ceiling-cracks-dubai": "تشققات-الاسقف-المعلقة-الجبسية-في-دبي",
  "regrouting-vs-retiling-dubai": "اعادة-الترويب-ام-اعادة-التبليط-في-دبي",
  "how-long-does-interior-paint-last-dubai": "كم-يدوم-الدهان-الداخلي-في-دبي",
  "pre-summer-ac-service-checklist-dubai": "قائمة-صيانة-المكيف-قبل-الصيف-في-دبي",
  "deep-cleaning-dubai-what-included": "التنظيف-العميق-في-دبي-ماذا-يشمل",
  "villa-deep-cleaning-checklist-dubai": "قائمة-التنظيف-العميق-للفلل-في-دبي",
  "move-in-move-out-cleaning-dubai": "تنظيف-الانتقال-الى-السكن-والخروج-منه-في-دبي",
  "sofa-cleaning-dubai-methods-fabrics": "تنظيف-الكنب-في-دبي-الطرق-والاقمشة",
  "change-locks-moving-into-new-home-dubai": "تغيير-الاقفال-عند-الانتقال-الى-منزل-جديد-في-دبي",
  "ac-gas-filling-station-near-me-dubai": "تعبئة-غاز-المكيف-قريب-مني-في-دبي",
  "ac-outdoor-unit-repair-dubai": "اصلاح-الوحدة-الخارجية-للمكيف-في-دبي",
  "air-conditioner-duct-cleaning-near-me-dubai": "تنظيف-مجاري-المكيفات-قريب-مني-في-دبي",
  "ac-cleaning-in-jvc-dubai": "تنظيف-المكيفات-في-قرية-جميرا-الدائرية-دبي",
  "oven-repair-in-dubai": "اصلاح-الافران-في-دبي",
  "cooker-repair-dubai": "اصلاح-المواقد-في-دبي",
  "stove-oven-repair-dubai": "اصلاح-الفرن-والموقد-في-دبي",
  "bathroom-deep-cleaning-dubai": "تنظيف-الحمامات-بعمق-في-دبي",
  "post-construction-floor-cleaning-dubai": "تنظيف-الارضيات-بعد-البناء-في-دبي",
  "door-repair-dubai": "اصلاح-الابواب-في-دبي",
  "kitchen-deep-cleaning-dubai": "التنظيف-العميق-للمطبخ-في-دبي",
  "ac-vents-vs-ac-ducts-cleaning-dubai": "فتحات-المكيف-ام-مجاري-المكيف-ماذا-تنظف",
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

// Pages with their own standalone URL instead of the generated one, so each
// targets its own keyword (/services/split-ac-cleaning-dubai rather than
// /services/ac-cleaning-dubai/split-ac-cleaning). The list lives in
// src/i18n/public-paths.ts; keys here are the app's internal paths. The old
// URLs 301/308 to these (src/proxy.ts).
const publicPathAliases: Record<string, string> = Object.fromEntries(
  Object.entries(publicServiceSlugs).map(([key, slug]) => [`/services/${key}`, `/services/${slug}`])
);
// Arabic: the page's own Arabic slug, as a one-level service URL. A renamed
// service uses the Arabic slug of its new English name when there is one.
const arabicPathAliases: Record<string, string> = Object.fromEntries(
  Object.entries(publicServiceSlugs).map(([key, slug]) => {
    const segment = key.includes("/")
      ? arabicSegments[key.split("/")[1]]
      : (arabicSegments[slug.replace(/-dubai$/, "")] ?? arabicSegments[key]);
    return [`/services/${key}`, `/${segment ?? key.split("/").pop()}/${arabicSegments.services}`];
  })
);
const invert = (map: Record<string, string>) =>
  Object.fromEntries(Object.entries(map).map(([internal, alias]) => [alias, internal]));
// Renamed standalone URLs read back to their page too, so src/proxy.ts can 301 them.
const internalFromPublicAlias: Record<string, string> = {
  ...Object.fromEntries(Object.entries(previousPublicSlugs).map(([slug, key]) => [`/services/${slug}`, `/services/${key}`])),
  ...invert(publicPathAliases),
};
const internalFromArabicAlias = invert(arabicPathAliases);

// Service + area pages live under /areas with the service and the area in one slug:
//   English /areas/ac-cleaning-services-jumeirah, /areas/handyman-services-dubai-marina
//   Arabic  /ar/المناطق/<service>-في-<area>
// The app still routes them as /services/<service>/<area>. Earlier URLs
// (/services/ac-cleaning-jumeirah-dubai, /services/ac-cleaning-dubai/jumeirah and
// /ar/<service>-في-<area>/خدمات) are read back here so src/proxy.ts can 301 them.
// Longest area first, so "palm-jumeirah" wins over "jumeirah" when a URL is read back.
const AREAS = [...ALL_AREAS].sort((a, b) => b.length - a.length);
const areaUrlPart = (area: string) => (area.includes("dubai") ? area : `${area}-dubai`);
const AREA_JOIN_AR = "-في-";
const AREAS_AR = arabicSegments.areas;

// Shorter service names for the /areas URL where the slug is long.
const areaPageServiceNames: Record<string, string> = { "ac-maintenance-repair": "ac-maintenance" };
const serviceFromAreaPageName = Object.fromEntries(Object.entries(areaPageServiceNames).map(([k, v]) => [v, k]));
const AREA_PAGE_JOIN = "-services-";

// "/services/painting/dubai-marina" -> "/areas/painting-services-dubai-marina"
function serviceAreaPublicPath(service: string, area: string): string {
  return `/areas/${areaPageServiceNames[service] ?? service}${AREA_PAGE_JOIN}${area}`;
}

// Reads "painting-services-dubai-marina" back as ["painting", "dubai-marina"]. An area
// hub with a slug of the same shape (painting-services-palm-jumeirah) stays a hub.
function areaFromAreaPageSlug(slug: string): [service: string, area: string] | undefined {
  for (const area of AREAS) {
    const part = `${AREA_PAGE_JOIN}${area}`;
    if (slug.endsWith(part) && slug.length > part.length) {
      const name = slug.slice(0, -part.length);
      const service = serviceFromAreaPageName[name] ?? name;
      if (movedAreaPage(service, area) === `/areas/${slug}`) return undefined;
      return [service, area];
    }
  }
}

function areaFromPublicSlug(slug: string): [service: string, area: string] | undefined {
  for (const area of AREAS) {
    const part = `-${areaUrlPart(area)}`;
    if (slug.endsWith(part) && slug.length > part.length) return [slug.slice(0, -part.length), area];
  }
}

function areaFromArabicSegment(segment: string): [service: string, area: string] | undefined {
  for (const area of AREAS) {
    const part = `${AREA_JOIN_AR}${arabicSegments[area]}`;
    if (segment.endsWith(part) && segment.length > part.length) {
      const service = englishFromArabic[segment.slice(0, -part.length)];
      if (service) return [service, area];
    }
  }
}

// "/services/painting" -> "/خدمات-الدهانات/خدمات" and
// "/services/painting/dubai-marina" -> "/خدمات-الدهانات-في-دبي-مارينا/خدمات"
// (service pages put the "services" word last in Arabic URLs).
// Other paths map segment by segment; unmapped segments stay as they are.
export function toArabicPath(path: string): string {
  const aliased = arabicPathAliases[path.replace(/(.)\/$/, "$1")];
  if (aliased) return aliased;
  const parts = path.split("/").filter(Boolean);
  const mapped = parts.map((segment) => arabicSegments[segment] ?? segment);
  if (parts[0] === "services" && parts.length === 3 && ALL_AREAS.includes(parts[2])) {
    return `/${AREAS_AR}/${mapped[1]}${AREA_JOIN_AR}${mapped[2]}`;
  }
  if (parts[0] === "services" && parts.length > 1) {
    return `/${[...mapped.slice(1), SERVICES_AR].join("/")}`;
  }
  return path.endsWith("/") && path !== "/" ? `/${mapped.join("/")}/` : `/${mapped.join("/")}`;
}

// Reverse of toArabicPath; accepts raw or percent-encoded Arabic.
export function toEnglishPath(path: string): string {
  const parts = path.split("/").filter(Boolean).map(decode);
  const aliased = internalFromArabicAlias[`/${parts.join("/")}`];
  if (aliased) return aliased;
  // Current form /المناطق/<service>-في-<area>; an exact slug (an area hub or an area page) wins.
  if (parts.length === 2 && parts[0] === AREAS_AR && !englishFromArabic[parts[1]]) {
    const serviceArea = areaFromArabicSegment(parts[1]);
    if (serviceArea) return `/services/${serviceArea.join("/")}`;
  }
  // Earlier form /<service>-في-<area>/خدمات.
  if (parts.length === 2 && parts[1] === SERVICES_AR) {
    const serviceArea = areaFromArabicSegment(parts[0]);
    if (serviceArea) return `/services/${serviceArea.join("/")}`;
  }
  if (parts.length > 1 && parts[parts.length - 1] === SERVICES_AR) {
    return `/${["services", ...parts.slice(0, -1).map((p) => englishFromArabic[p] ?? p)].join("/")}`;
  }
  const mapped = parts.map((p) => englishFromArabic[p] ?? p);
  return path.endsWith("/") && path !== "/" ? `/${mapped.join("/")}/` : `/${mapped.join("/")}`;
}

// English service URLs carry a "-dubai" suffix on the service segment:
// /services/villa-maintenance-dubai. The app itself keeps the plain service
// slug ("villa-maintenance") as its ID, so data files, image maps and Arabic
// slugs are untouched; public URLs are built here (localizePath) and read back
// by src/proxy.ts. Sub-service pages (src/i18n/public-paths.ts) and service +
// area pages get one-level URLs of their own (see above).
export const SERVICE_URL_SUFFIX = "-dubai";

const SERVICE_SEGMENT = /^(\/services\/)([^/?#]+)([\s\S]*)$/;
const SERVICE_AREA_PATH = /^\/services\/([^/?#]+)\/([^/?#]+)\/?$/;

// "/services/villa-maintenance" -> "/services/villa-maintenance-dubai"
// "/services/villa-maintenance/jumeirah" -> "/areas/villa-maintenance-services-jumeirah"
export function toPublicServicePath(path: string): string {
  const [, base, rest] = path.match(/^([^?#]*)([\s\S]*)$/)!;
  const internal = internalFromPublicAlias[base] ?? base;
  const aliased = publicPathAliases[internal.replace(/(.)\/$/, "$1")];
  if (aliased) return `${aliased}${rest}`;
  const serviceArea = base.match(SERVICE_AREA_PATH);
  if (serviceArea && !serviceArea[1].endsWith(SERVICE_URL_SUFFIX) && ALL_AREAS.includes(serviceArea[2])) {
    return `${serviceAreaPublicPath(serviceArea[1], serviceArea[2])}${rest}`;
  }
  const match = path.match(SERVICE_SEGMENT);
  if (!match || match[2].endsWith(SERVICE_URL_SUFFIX)) return path;
  return `${match[1]}${match[2]}${SERVICE_URL_SUFFIX}${match[3]}`;
}

// Reverse of toPublicServicePath. Also accepts the older two-level URLs
// ("/services/villa-maintenance-dubai/jumeirah") so src/proxy.ts can redirect them.
export function toInternalServicePath(path: string): string {
  const [, base, rest] = path.match(/^([^?#]*)([\s\S]*)$/)!;
  const aliased = internalFromPublicAlias[base.replace(/(.)\/$/, "$1")];
  if (aliased) return `${aliased}${rest}`;
  const areaPage = base.match(/^\/areas\/([^/?#]+?)\/?$/);
  if (areaPage) {
    const serviceArea = areaFromAreaPageSlug(areaPage[1]);
    if (serviceArea) return `/services/${serviceArea.join("/")}${rest}`;
  }
  const single = base.match(/^\/services\/([^/?#]+?)\/?$/);
  if (single) {
    const serviceArea = areaFromPublicSlug(single[1]);
    if (serviceArea) return `/services/${serviceArea.join("/")}${rest}`;
  }
  const match = path.match(SERVICE_SEGMENT);
  if (!match || !match[2].endsWith(SERVICE_URL_SUFFIX)) return path;
  return `${match[1]}${match[2].slice(0, -SERVICE_URL_SUFFIX.length)}${match[3]}`;
}
