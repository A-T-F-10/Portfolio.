/* ============================================
   Arabic copy for the language toggle (js/app.js applies it).
   AR_TEXT: English page text (trimmed) -> Arabic. Text that is not listed stays as it is.
   AR_ATTR: English attribute values (placeholder, aria-label, alt) -> Arabic.
   AR_UI: strings that app.js builds itself.
   AR_PROJECTS: per project id, the Arabic subtitle, description and stat labels.
   ============================================ */
window.AR_TEXT = {
  "Skip to content": "تخطَّ إلى المحتوى",
  "Atif Adem — Portfolio": "عاطف آدم — معرض الأعمال",
  "Mecca, KSA": "مكة المكرمة",
  "Atif Adem": "عاطف آدم",
  "About": "نبذة",
  "Work": "الأعمال",
  "Stack": "التقنيات",
  "Contact": "تواصل",
  "MECCA": "مكة",
  "Mecca": "مكة",
  "Let's talk": "لنتحدث",

  // Hero
  "Open to opportunities": "متاح لفرص جديدة",
  "Software Engineer — Flutter · Backend · Cloud": "مهندس برمجيات — Flutter · Backend · Cloud",
  "Atif": "عاطف",
  "Adem": "آدم",
  "I build": "أبني",
  "mobile apps.": "تطبيقات الجوال.",
  "backend APIs.": "واجهات API خلفية.",
  "cloud platforms.": "منصات سحابية.",
  "real products.": "منتجات حقيقية.",
  "Software Engineer focused on shipping production-grade mobile apps, backend APIs, and cloud-deployed platforms. I've built systems processing millions of records and apps serving thousands of users.":
    "مهندس برمجيات متخصص في بناء تطبيقات جوال وواجهات API ومنصات سحابية جاهزة للإنتاج. بنيت أنظمة تعالج ملايين السجلات وتطبيقات يستخدمها آلاف المستخدمين.",
  "View projects": "استعرض المشاريع",
  "Get in touch": "تواصل معي",
  "Resume": "السيرة الذاتية",
  "Scroll": "مرّر",
  "Based in Mecca, KSA": "مقيم في مكة المكرمة",

  // Marquee
  "Mobile apps": "تطبيقات الجوال",
  "Backend systems": "أنظمة خلفية",
  "Cloud deployments": "نشر سحابي",
  "Real-time dashboards": "لوحات تحكم لحظية",
  "Production systems": "أنظمة إنتاجية",

  // About
  "I'm a Software Engineer with 3+ years of hands-on experience delivering production-grade platforms and cross-platform mobile applications.":
    "أنا مهندس برمجيات بخبرة عملية تزيد عن 3 سنوات في تسليم منصات جاهزة للإنتاج وتطبيقات جوال متعددة المنصات.",
  "Mobile apps shipped": "تطبيقات جوال منشورة",
  "Years experience": "سنوات خبرة",
  "Users served": "مستخدم مستفيد",
  "I've built enterprise systems that process millions of data entries for Hajj operations under the Saudi Ministry of Hajj and Umrah, developed integrated expo ecosystems with AI-powered engines, and created cross-platform apps used by thousands of users.":
    "بنيت أنظمة مؤسسية تعالج ملايين البيانات لعمليات الحج لصالح وزارة الحج والعمرة، وطوّرت منظومات متكاملة للمعارض بمحركات ذكاء اصطناعي، وأنشأت تطبيقات متعددة المنصات يستخدمها آلاف المستخدمين.",
  "My approach is product-focused: I care about architecture, performance, user experience, and shipping reliable software. Whether it's designing REST APIs, building Flutter apps with clean state management, or deploying to cloud infrastructure — I focus on making systems that work at scale.":
    "أركّز على المنتج: يهمني تصميم البنية والأداء وتجربة المستخدم وتسليم برمجيات موثوقة. سواء كان تصميم واجهات REST API، أو بناء تطبيقات Flutter بإدارة حالة نظيفة، أو النشر على البنية السحابية — هدفي أنظمة تعمل بكفاءة على نطاق واسع.",
  "Systems Thinking": "التفكير المنظومي",
  "Architecture-first approach": "البنية أولاً",
  "Product Focus": "التركيز على المنتج",
  "Ship features that solve problems": "ميزات تحل مشاكل حقيقية",
  "Full Stack": "تطوير متكامل",
  "Mobile to backend to deployment": "من الجوال إلى الخادم إلى النشر",
  "Quick info": "معلومات سريعة",
  "Available": "متاح",
  "Location": "الموقع",
  "Mecca, Saudi Arabia": "مكة المكرمة، السعودية",
  "Email": "البريد",
  "Focus": "التخصص",
  "Flutter, Backend, Cloud": "Flutter، الأنظمة الخلفية، السحابة",
  "Languages": "اللغات",
  "Arabic, English": "العربية، الإنجليزية",
  "Status": "الحالة",
  "Open to work": "متاح للعمل",
  "Hire me": "وظّفني",
  "Download CV": "تحميل السيرة الذاتية",

  // Work
  "Selected work": "أعمال مختارة",
  "Selected": "أعمال",
  "engineering": "هندسية",
  "work": "مختارة",
  "Real systems built for real users — not tutorial projects. Pick one to open the case.":
    "أنظمة حقيقية لمستخدمين حقيقيين — لا مشاريع تدريبية. اختر مشروعاً لعرض تفاصيله.",
  "All": "الكل",
  "Apps": "تطبيقات",
  "Web": "مواقع",
  "Web platforms": "منصات ويب",

  // Stack
  "Technologies I work with": "التقنيات التي أعمل بها",
  "Organized by depth of experience — honest and transparent.": "مرتبة حسب عمق الخبرة — بصدق وشفافية.",
  "Tier 01": "المستوى 01",
  "Tier 02": "المستوى 02",
  "Tier 03": "المستوى 03",
  "Core expertise": "خبرة أساسية",
  "Production experience, daily use": "خبرة إنتاجية واستخدام يومي",
  "Working knowledge": "معرفة عملية",
  "Project experience, confident usage": "خبرة في مشاريع واستخدام بثقة",
  "Currently exploring": "أستكشفها حالياً",
  "Learning & building with": "أتعلمها وأبني بها",
  "AI Integrations": "تكامل الذكاء الاصطناعي",

  // Contact
  "Let's build": "لنبنِ",
  "something": "شيئاً",
  "together.": "معاً.",
  "Open to full-time roles, contract work, and collaboration.": "متاح للوظائف بدوام كامل والعمل بعقود والتعاون.",
  "WhatsApp": "واتساب",
  "Send a message": "أرسل رسالة",
  "Reply via email": "الرد عبر البريد",
  "Name": "الاسم",
  "Subject": "الموضوع",
  "Message": "الرسالة",
  "Send message": "إرسال الرسالة",

  // Footer and case view
  "Local time in Mecca ·": "التوقيت المحلي في مكة ·",
  "Back to top": "العودة للأعلى",
  "Designed & engineered by Atif Adem": "تصميم وتطوير عاطف آدم",
  "© 2026 Atif Adem. All rights reserved.": "© 2026 عاطف آدم. جميع الحقوق محفوظة.",
  "Next project": "المشروع التالي",
};

window.AR_ATTR = {
  "Your name": "اسمك",
  "Job opportunity / Project / Collaboration": "فرصة عمل / مشروع / تعاون",
  "Tell me about the role or project...": "أخبرني عن الوظيفة أو المشروع...",
  "Open menu": "فتح القائمة",
  "Previous project": "المشروع السابق",
  "Next project": "المشروع التالي",
  "Close project": "إغلاق المشروع",
  "Filter projects": "تصفية المشاريع",
  "Available for work — get in touch": "متاح للعمل — تواصل معي",
  "Atif Adem, back to top": "عاطف آدم، العودة للأعلى",
  "Portrait of Atif Adem": "صورة عاطف آدم",
  "Main": "الرئيسية",
  "Mobile": "الجوال",
};

window.AR_UI = {
  title: "عاطف آدم — مهندس برمجيات | Flutter والأنظمة الخلفية والسحابة",
  "Mobile app": "تطبيق جوال",
  "Web platform": "منصة ويب",
  "Live": "مباشر",
  "View": "عرض",
  "Open {name} case study": "عرض تفاصيل {name}",
  "Visit {host}": "زيارة {host}",
  "Ask me about this build": "اسألني عن هذا المشروع",
  "Please fill in every field with a valid email.": "يرجى تعبئة جميع الحقول ببريد إلكتروني صحيح.",
  "Sending…": "جارٍ الإرسال…",
  "Message sent — thank you": "تم الإرسال — شكراً لك",
  "Thanks — your message is on its way.": "شكراً — رسالتك في الطريق.",
  "Opening your email app…": "جارٍ فتح تطبيق البريد…",
  "The site couldn't send it directly, so your email app is opening with the message filled in.":
    "تعذّر الإرسال من الموقع مباشرة، لذلك سيفتح تطبيق البريد والرسالة جاهزة.",
};

window.AR_PROJECTS = {
  p1: { sub: "رصد الامتثال في الحج", desc: "نظام لرصد الامتثال في الحج لصالح وزارة الحج والعمرة، بنيته بالكامل مع رصد رقمي ذكي وتقارير آلية ولوحات تحكم لحظية.", stats: ["إدخال بيانات معالَج", "تقييم مُدار", "مستخدم مسجّل"] },
  p2: { sub: "منظومة إدارة المعارض", desc: "منظومة معارض متكاملة تضم بوابات للمستثمرين والتجار والرعاة، ومحرك توصيات بالذكاء الاصطناعي، وتمثيلاً بالتوأم الرقمي، وإدارة حشود عبر إنترنت الأشياء، وأتمتة متوافقة مع هيئة الزكاة والضريبة والجمارك. تشمل تطبيق Flutter مع خط CI/CD.", stats: ["منصات ذكية", "مركز قيادة وتحكم", "إدارة الحشود"] },
  p9: { sub: "منصة عمليات مؤسسية", desc: "منصة لشركة عمليات مؤسسية في تطوير البنية التحتية وإدارة الحشود وتشغيل المرافق والتحول الرقمي، تخدم مشاريع رؤية 2030 والجهات الحكومية." },
  p17: { sub: "تطبيق ميداني لإدارة المرافق", desc: "المطوّر الرئيسي للتطبيق الميداني لنظام زمام لإدارة المرافق. يدير الفنيون والمشرفون أوامر العمل وقوائم الفحص والموافقات والمهام والحضور عبر GPS من جوالاتهم — 33 شاشة ضمن 12 وحدة، تستهلك 67 نقطة API من خادم Odoo 19. عربي أولاً مع دعم كامل للإنجليزية (أكثر من 1,400 نص مترجم)، وإشعارات فورية ومرفقات ومراقبة أخطاء عبر Sentry، وإصدارات Android موقّعة تُنشر تلقائياً عبر GitHub Actions.", stats: ["اختبار آلي", "سطر برمجي Dart", "إصدار منشور"] },
  p3: { sub: "امتثال النقل في الحج", desc: "نظام لرصد امتثال النقل للحافلات ونقاط التجمع خلال الحج، يتابع عمليات الأسطول وامتثال المحطات وإدارة المسارات والتتبع اللحظي عبر GPS لخدمات نقل الحجاج." },
  p11: { sub: "منصة تعليم إلكتروني", desc: "منصة تعليم إلكتروني تقدم دورات تأهيلية وتطويرية بأساليب تعلم تفاعلية وبرامج يصممها خبراء مع متابعة التقدم." },
  p6: { sub: "تتبع الأمتعة بتقنية RFID", desc: "تطبيق بتقنية RFID لمسح وتتبع أمتعة الحجاج، مع مسح لحظي واسترجاع فوري للبيانات وواجهة سهلة لغير التقنيين. يعالج آلاف عمليات المسح يومياً." },
  p7: { sub: "الاستثمار العقاري", desc: "منصة استثمار عقاري تساعد الجهات على إدارة مساهمات المساهمين في المشاريع العقارية، مع تتبع شفاف وتقارير للأرباح ولوحات للمستثمرين." },
  p5: { sub: "تطبيق حجز صالونات", desc: "منصة لإدارة الصالونات لحجز المواعيد واكتشاف الصالونات وإدارة الملفات الشخصية. تطبيق Flutter متعدد المنصات مع توفر لحظي وإشعارات فورية ودفع مدمج." },
  p8: { sub: "اكتشاف الأماكن الميسّرة", desc: "تطبيق لذوي الاحتياجات الخاصة يساعد على اكتشاف الخدمات والأماكن الميسّرة والموارد المتاحة، مبني على مبادئ التصميم الشامل والاكتشاف حسب الموقع." },
  p4: { sub: "حجز السفر والسياحة", desc: "منصة حجز سفر وسياحة للبحث عن الرحلات وحجز الإقامة والباقات، مع دفع آمن وبحث محسّن وتجربة حجز سلسة." },
  p10: { sub: "منصة خدمات استشارية", desc: "منصة خدمات استشارية للقطاعات الحكومية والخاصة وغير الربحية، تعرض ملفات الخبراء ودراسات الحالة وأدوات التواصل بين العميل والمستشار." },
  p12: { sub: "دليل الجمعيات الخيرية", desc: "تطبيق للبحث عن الجمعيات الخيرية والتواصل معها، لتصفح الملفات والخدمات وبيانات التواصل بتنقل سلس على مختلف المنصات." },
  p13: { sub: "منصة إعلامية للحج والعمرة", desc: "منصة إعلامية حائزة على جوائز تغطي الحج والعمرة — أخبار وقصص ومحتوى مرئي عن مكة وموسم الحج، مع نظام نشر سريع لإدارة المحتوى." },
  p14: { sub: "وكالة تسويق رقمي", desc: "موقع لوكالة تسويق رقمي وإبداع يعرض الخدمات والأعمال والحملات، مع نماذج تواصل لاستقطاب العملاء وتصميم متجاوب." },
  p15: { sub: "موقع مكتب محاماة", desc: "موقع احترافي لمكتب محاماة يقدم خدمات قانونية متنوعة، يعرض مجالات الممارسة وملفات المحامين وآراء العملاء، مع نماذج استفسار وحجز مواعيد." },
  p16: { sub: "إنشاء ومسح رموز QR", desc: "تطبيق متعدد المنصات لإنشاء رموز QR ومسحها، مع إنشاء رموز مخصصة ومسح سريع بالكاميرا ومعالجة آمنة للبيانات — أُطلق دون أخطاء وفي الموعد." },
};
