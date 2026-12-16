/**
 * WISC Landing Page - Main JS
 * Handles: i18n (EN/AR + RTL/LTR), portfolio rendering, filters, modal,
 * scroll reveal, counters, nav, and contact form.
 */
(() => {
  'use strict';

  // -------------------- TRANSLATIONS --------------------
  const translations = {
    en: {
      'nav.home': 'Home',
      'nav.services': 'Services',
      'nav.portfolio': 'Portfolio',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.cta': 'Start a Project',
      'theme.light': 'Light',
      'theme.dark': 'Dark',
      'theme.toLight': 'Switch to light mode',
      'theme.toDark': 'Switch to dark mode',

      'hero.eyebrow': 'Software & Tech Solutions',
      'hero.title1': 'We build digital products',
      'hero.title2': 'that move your business forward.',
      'hero.lead': 'Wisc is a software and technology partner that turns ambitious ideas into scalable, high-performance web, mobile, and enterprise solutions — crafted with precision and built to last.',
      'hero.ctaPrimary': 'Get a Quote',
      'hero.ctaSecondary': 'View Our Work',
      'hero.trust': 'Trusted by businesses to deliver real results.',
      'hero.scroll': 'Scroll',
      'hero.mock.live': 'Live',
      'hero.mock.title': 'Project Overview',
      'hero.mock.sub': 'Real-time performance insights',
      'hero.mock.badge': 'On Track',
      'hero.mock.stat1': 'Active Projects',
      'hero.mock.stat2': 'Uptime',
      'hero.mock.stat3': 'Delivery',
      'hero.mock.chart': 'Growth & Performance',
      'hero.mock.row1': 'E-Commerce Platform',
      'hero.mock.row2': 'Mobile Application',
      'hero.float1.title': 'Project Delivered',
      'hero.float1.sub': 'On time, every time',
      'hero.float2.title': 'High Performance',
      'hero.float2.sub': 'Built for scale',

      'services.eyebrow': 'What we do',
      'services.title': 'Services built to ',
      'services.titleAccent': 'power your growth.',
      'services.lead': 'From idea to launch and beyond, we deliver end-to-end technology solutions tailored to your business goals.',
      'services.s1.title': 'Web Development',
      'services.s1.desc': 'Fast, secure, and scalable websites and web apps built with modern technologies and best practices.',
      'services.s1.f1': 'Corporate & landing websites',
      'services.s1.f2': 'Web platforms & dashboards',
      'services.s1.f3': 'E-commerce solutions',
      'services.s2.title': 'Mobile App Development',
      'services.s2.desc': 'Beautiful, high-performance mobile apps for iOS and Android that users love to use.',
      'services.s2.f1': 'iOS & Android apps',
      'services.s2.f2': 'Cross-platform solutions',
      'services.s2.f3': 'App launch & support',
      'services.s3.title': 'Custom Enterprise Systems',
      'services.s3.desc': 'Tailor-made systems that streamline operations, automate workflows, and connect your business.',
      'services.s3.f1': 'ERP & management systems',
      'services.s3.f2': 'Workflow automation',
      'services.s3.f3': 'Integrations & APIs',
      'services.s4.title': 'UI/UX & Tech Consulting',
      'services.s4.desc': 'Human-centered design and strategic technical guidance that turn complexity into clarity.',
      'services.s4.f1': 'UI/UX research & design',
      'services.s4.f2': 'Technical architecture',
      'services.s4.f3': 'Cloud & scaling strategy',

      'portfolio.eyebrow': 'Our work',
      'portfolio.title': 'Projects that deliver ',
      'portfolio.titleAccent': 'real impact.',
      'portfolio.lead': "A selection of products we've crafted — from marketplaces to enterprise systems — built with care, performance, and scale in mind.",
      'portfolio.filterAll': 'All Projects',
      'portfolio.filterWeb': 'Web Platforms',
      'portfolio.filterSystem': 'Enterprise Systems',
      'portfolio.empty': 'No projects found in this category.',
      'portfolio.sourceNote': 'Project data is loaded from the local portfolio directories and manifest.',
      'portfolio.viewDetails': 'View Details',
      'portfolio.featured': 'Featured',

      'about.eyebrow': 'Why choose Wisc',
      'about.title': 'A tech partner you can ',
      'about.titleAccent': 'actually rely on.',
      'about.lead': "We don't just write code — we solve real business problems. Our team combines engineering discipline with product thinking to deliver solutions that are fast, secure, and built to grow with you.",
      'about.s1.title': 'Scalable Architecture',
      'about.s1.desc': 'Solutions designed to handle growth — from MVP to enterprise scale.',
      'about.s2.title': 'Agile & Transparent Delivery',
      'about.s2.desc': 'Clear communication, iterative progress, and no surprises along the way.',
      'about.s3.title': 'Quality & Long-term Support',
      'about.s3.desc': 'Clean code, thorough testing, and reliable support after launch.',
      'about.statsLabel': 'Wisc by the numbers',
      'about.stat1': 'Projects Delivered',
      'about.stat2': 'Client Satisfaction',
      'about.stat3': 'Years of Experience',
      'about.stat4': 'Support & Commitment',
      'about.statsNote': 'Focused on quality, performance, and long-term partnerships.',

      'contact.eyebrow': "Let's work together",
      'contact.title': 'Ready to build something ',
      'contact.titleAccent': 'great?',
      'contact.lead': "Tell us about your idea, and we'll help you turn it into a reliable, beautiful digital product. Get a free consultation and a clear project roadmap.",
      'contact.emailLabel': 'Email',
      'contact.phoneLabel': 'Phone / WhatsApp',
      'contact.locationLabel': 'Location',
      'contact.locationValue': 'Cairo, Egypt — Working worldwide',
      'contact.form.name': 'Full Name',
      'contact.form.namePh': 'Your name',
      'contact.form.email': 'Email Address',
      'contact.form.emailPh': 'you@example.com',
      'contact.form.service': 'Service Needed',
      'contact.form.servicePh': 'Select a service',
      'contact.form.optWeb': 'Web Development',
      'contact.form.optMobile': 'Mobile App Development',
      'contact.form.optEnterprise': 'Custom Enterprise System',
      'contact.form.optUiux': 'UI/UX & Tech Consulting',
      'contact.form.optOther': 'Other',
      'contact.form.message': 'Project Details',
      'contact.form.messagePh': 'Tell us about your project, goals, and timeline...',
      'contact.form.submit': 'Send Message',
      'contact.form.sending': 'Opening your mail app...',
      'contact.form.success': 'Your mail app should open now. If it didn’t, email us directly at k.sheta33@gmail.com.',
      'contact.form.error': 'Please fill in all fields with a valid email address.',

      'footer.about': 'We build scalable software and digital experiences that help businesses grow, operate smarter, and stand out.',
      'footer.links': 'Quick Links',
      'footer.services': 'Services',
      'footer.contactTitle': 'Get in touch',
      'footer.rights': 'All rights reserved.',
      'footer.made': 'Built with care for ambitious businesses.',

      'modal.highlights': 'Key Highlights',
      'modal.stack': 'Tech Stack',
      'modal.source': 'Source:',
      'modal.cta': 'Build something like this',
      'modal.close': 'Close'
    },
    ar: {
      'nav.home': 'الرئيسية',
      'nav.services': 'خدماتنا',
      'nav.portfolio': 'أعمالنا',
      'nav.about': 'لماذا Wisc',
      'nav.contact': 'تواصل معنا',
      'nav.cta': 'ابدأ مشروعك',
      'theme.light': 'فاتح',
      'theme.dark': 'داكن',
      'theme.toLight': 'التبديل إلى الوضع الفاتح',
      'theme.toDark': 'التبديل إلى الوضع الداكن',

      'hero.eyebrow': 'حلول برمجية وتقنية',
      'hero.title1': 'نبني منتجات رقمية',
      'hero.title2': 'تدفع عملك إلى الأمام.',
      'hero.lead': 'Wisc شريكك التقني والبرمجي لتحويل الأفكار الطموحة إلى حلول ويب وموبايل وأنظمة مؤسسية قابلة للتوسع وعالية الأداء — تُبنى بدقة وتدوم طويلًا.',
      'hero.ctaPrimary': 'احصل على عرض سعر',
      'hero.ctaSecondary': 'شاهد أعمالنا',
      'hero.trust': 'يثق بنا عملاؤنا لتحويل أفكارهم إلى نتائج حقيقية.',
      'hero.scroll': 'مرّر للأسفل',
      'hero.mock.live': 'مباشر',
      'hero.mock.title': 'نظرة عامة على المشروع',
      'hero.mock.sub': 'مؤشرات أداء لحظية',
      'hero.mock.badge': 'على المسار',
      'hero.mock.stat1': 'مشاريع نشطة',
      'hero.mock.stat2': 'وقت التشغيل',
      'hero.mock.stat3': 'سرعة التسليم',
      'hero.mock.chart': 'النمو والأداء',
      'hero.mock.row1': 'منصة تجارة إلكترونية',
      'hero.mock.row2': 'تطبيق جوال',
      'hero.float1.title': 'تم تسليم المشروع',
      'hero.float1.sub': 'في الوقت المحدد دائمًا',
      'hero.float2.title': 'أداء عالي',
      'hero.float2.sub': 'مصمم للتوسع',

      'services.eyebrow': 'ماذا نقدم',
      'services.title': 'خدمات مصممة ',
      'services.titleAccent': 'لتنمية أعمالك.',
      'services.lead': 'من الفكرة إلى الإطلاق وما بعده، نقدم حلولًا تقنية متكاملة مصممة خصيصًا لتحقيق أهداف عملك.',
      'services.s1.title': 'تطوير مواقع الويب',
      'services.s1.desc': 'مواقع وتطبيقات ويب سريعة وآمنة وقابلة للتوسع مبنية بأحدث التقنيات وأفضل الممارسات.',
      'services.s1.f1': 'مواقع شركات وصفحات هبوط',
      'services.s1.f2': 'منصات ويب ولوحات تحكم',
      'services.s1.f3': 'حلول التجارة الإلكترونية',
      'services.s2.title': 'تطوير تطبيقات الجوال',
      'services.s2.desc': 'تطبيقات جوال جميلة وعالية الأداء لنظامي iOS وAndroid يحب المستخدمون استخدامها.',
      'services.s2.f1': 'تطبيقات iOS و Android',
      'services.s2.f2': 'حلول متعددة المنصات',
      'services.s2.f3': 'إطلاق التطبيق والدعم المستمر',
      'services.s3.title': 'أنظمة مؤسسية مخصصة',
      'services.s3.desc': 'أنظمة مصممة خصيصًا لتبسيط العمليات وأتمتة سير العمل وربط أقسام عملك.',
      'services.s3.f1': 'أنظمة ERP وإدارة الأعمال',
      'services.s3.f2': 'أتمتة سير العمل',
      'services.s3.f3': 'التكاملات وواجهات API',
      'services.s4.title': 'UI/UX والاستشارات التقنية',
      'services.s4.desc': 'تصميم يركز على الإنسان واستشارات تقنية استراتيجية تحول التعقيد إلى وضوح.',
      'services.s4.f1': 'بحث وتصميم UI/UX',
      'services.s4.f2': 'الهندسة والبنية التقنية',
      'services.s4.f3': 'استراتيجية السحابة والتوسع',

      'portfolio.eyebrow': 'أعمالنا',
      'portfolio.title': 'مشاريع تحقق ',
      'portfolio.titleAccent': 'أثرًا حقيقيًا.',
      'portfolio.lead': 'مجموعة من المنتجات التي صممناها — من المنصات الإلكترونية إلى الأنظمة المؤسسية — بُنيت بعناية وأداء عالي وقابلية للتوسع.',
      'portfolio.filterAll': 'كل المشاريع',
      'portfolio.filterWeb': 'منصات ويب',
      'portfolio.filterSystem': 'أنظمة مؤسسية',
      'portfolio.empty': 'لا توجد مشاريع في هذا التصنيف.',
      'portfolio.sourceNote': 'يتم تحميل بيانات المشاريع من مجلدات الأعمال المحلية وملف البيان (manifest).',
      'portfolio.viewDetails': 'عرض التفاصيل',
      'portfolio.featured': 'مميز',

      'about.eyebrow': 'لماذا تختار Wisc',
      'about.title': 'شريك تقني يمكنك ',
      'about.titleAccent': 'الاعتماد عليه فعلًا.',
      'about.lead': 'نحن لا نكتب الكود فقط — بل نحل مشكلات الأعمال الحقيقية. يجمع فريقنا بين الانضباط الهندسي والتفكير المنتج لتقديم حلول سريعة وآمنة وقابلة للنمو معك.',
      'about.s1.title': 'بنية قابلة للتوسع',
      'about.s1.desc': 'حلول مصممة لاستيعاب النمو — من المنتج الأولي إلى مستوى المؤسسات.',
      'about.s2.title': 'تسليم مرن وشفاف',
      'about.s2.desc': 'تواصل واضح وتقدم تدريجي دون مفاجآت على طول الطريق.',
      'about.s3.title': 'جودة ودعم مستمر',
      'about.s3.desc': 'كود نظيف واختبارات دقيقة ودعم موثوق بعد الإطلاق.',
      'about.statsLabel': 'Wisc بالأرقام',
      'about.stat1': 'مشروع تم تسليمه',
      'about.stat2': 'رضا العملاء',
      'about.stat3': 'سنوات خبرة',
      'about.stat4': 'دعم والتزام',
      'about.statsNote': 'نركز على الجودة والأداء وبناء شراكات طويلة المدى.',

      'contact.eyebrow': 'لنعمل معًا',
      'contact.title': 'جاهز لبناء شيء ',
      'contact.titleAccent': 'رائع؟',
      'contact.lead': 'أخبرنا عن فكرتك وسنساعدك على تحويلها إلى منتج رقمي موثوق وجميل. احصل على استشارة مجانية وخطة طريق واضحة لمشروعك.',
      'contact.emailLabel': 'البريد الإلكتروني',
      'contact.phoneLabel': 'الهاتف / واتساب',
      'contact.locationLabel': 'الموقع',
      'contact.locationValue': 'القاهرة، مصر — نعمل مع عملاء حول العالم',
      'contact.form.name': 'الاسم الكامل',
      'contact.form.namePh': 'اكتب اسمك',
      'contact.form.email': 'البريد الإلكتروني',
      'contact.form.emailPh': 'you@example.com',
      'contact.form.service': 'الخدمة المطلوبة',
      'contact.form.servicePh': 'اختر الخدمة',
      'contact.form.optWeb': 'تطوير مواقع الويب',
      'contact.form.optMobile': 'تطوير تطبيقات الجوال',
      'contact.form.optEnterprise': 'نظام مؤسسي مخصص',
      'contact.form.optUiux': 'UI/UX واستشارات تقنية',
      'contact.form.optOther': 'أخرى',
      'contact.form.message': 'تفاصيل المشروع',
      'contact.form.messagePh': 'أخبرنا عن مشروعك وأهدافك والجدول الزمني المتوقع...',
      'contact.form.submit': 'إرسال الرسالة',
      'contact.form.sending': 'جارٍ فتح تطبيق البريد...',
      'contact.form.success': 'من المفترض أن يفتح تطبيق البريد الآن. إذا لم يفتح، راسلنا مباشرة على k.sheta33@gmail.com.',
      'contact.form.error': 'يرجى تعبئة جميع الحقول وإدخال بريد إلكتروني صحيح.',

      'footer.about': 'نبني برمجيات وتجارب رقمية قابلة للتوسع تساعد الشركات على النمو والعمل بذكاء والتميز.',
      'footer.links': 'روابط سريعة',
      'footer.services': 'الخدمات',
      'footer.contactTitle': 'تواصل معنا',
      'footer.rights': 'جميع الحقوق محفوظة.',
      'footer.made': 'صُمّم بعناية لخدمة الأعمال الطموحة.',

      'modal.highlights': 'أبرز المميزات',
      'modal.stack': 'التقنيات المستخدمة',
      'modal.source': 'المصدر:',
      'modal.cta': 'ابنِ مشروعًا مشابهًا',
      'modal.close': 'إغلاق'
    }
  };


  // -------------------- STATE --------------------
  let currentLang = localStorage.getItem('wisc-lang') || 'en';
  let currentTheme = document.documentElement.getAttribute('data-theme') || localStorage.getItem('wisc-theme') || 'dark';
  let portfolioProjects = Array.isArray(window.PORTFOLIO_PROJECTS) ? [...window.PORTFOLIO_PROJECTS] : [];
  let activeFilter = 'all';

  // -------------------- HELPERS --------------------
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

  function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || translations.en[key] || key;
  }

  function getLocalized(project) {
    return project[currentLang] || project.en || {};
  }

  // -------------------- THEME --------------------
  function applyTheme(theme, options = {}) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    document.documentElement.style.colorScheme = currentTheme;

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', currentTheme === 'light' ? '#f8fafc' : '#0a1020');

    // Update toggle buttons
    const isLight = currentTheme === 'light';
    const label = isLight ? t('theme.dark') : t('theme.light');
    const aria = isLight ? t('theme.toDark') : t('theme.toLight');

    $$('#theme-toggle, #theme-toggle-mobile').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isLight));
      btn.setAttribute('aria-label', aria);
      btn.setAttribute('title', aria);
    });
    const d1 = $('#theme-toggle-label');
    const d2 = $('#theme-toggle-label-mobile');
    if (d1) d1.textContent = label;
    if (d2) d2.textContent = label;

    if (options.persist !== false) {
      try { localStorage.setItem('wisc-theme', currentTheme); } catch (_) {}
    }
  }

  function toggleTheme() {
    applyTheme(currentTheme === 'light' ? 'dark' : 'light');
  }

  // -------------------- I18N --------------------
  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    // Update text nodes
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = t(key);
      if (value == null) return;

      // For elements that contain the arrow SVG (CTA button), preserve the SVG
      const arrow = el.querySelector('.btn-arrow');
      if (arrow) {
        // Keep arrow, replace text
        // Remove text nodes
        Array.from(el.childNodes).forEach((n) => {
          if (n.nodeType === Node.TEXT_NODE) n.remove();
        });
        // Insert text before arrow
        el.insertBefore(document.createTextNode(value + ' '), arrow);
      } else {
        el.textContent = value;
      }
    });

    // Placeholders
    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = t(key);
      if (value) el.setAttribute('placeholder', value);
    });

    // Language toggle labels
    const label = currentLang === 'ar' ? 'English' : 'العربية';
    const l1 = $('#lang-toggle-label');
    const l2 = $('#lang-toggle-label-mobile');
    const l3 = $('#lang-toggle-label-footer');
    if (l1) l1.textContent = label;
    if (l2) l2.textContent = label;
    if (l3) l3.textContent = label;

    // Toggle button aria
    $$('#lang-toggle, #lang-toggle-mobile, #lang-toggle-footer').forEach((btn) => {
      btn.setAttribute('aria-label', currentLang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    });

    // Update document title/meta
    document.title = currentLang === 'ar'
      ? 'Wisc | حلول برمجية وتقنية'
      : 'Wisc | Software & Tech Solutions';
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', currentLang === 'ar'
        ? 'Wisc - حلول برمجية وتقنية. نبني مواقع وتطبيقات وأنظمة مؤسسية قابلة للتوسع تساعد عملك على النمو.'
        : 'Wisc - Software & Tech Solutions. We build scalable web, mobile, and enterprise systems that turn ideas into powerful digital products.');
    }

    // Re-render portfolio to apply localized content
    renderPortfolio();
    // Refresh theme toggle labels for current language
    applyTheme(currentTheme, { persist: false });
  }

  function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    localStorage.setItem('wisc-lang', currentLang);
    applyTranslations();
  }

  // -------------------- NAV / HEADER --------------------
  function initHeader() {
    const header = $('#site-header');
    const onScroll = () => {
      if (!header) return;
      header.classList.toggle('scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile menu
    const btn = $('#mobile-menu-btn');
    const menu = $('#mobile-menu');
    if (btn && menu) {
      btn.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('open');
        btn.classList.toggle('open', isOpen);
        btn.setAttribute('aria-expanded', String(isOpen));
      });
      // Close on link click
      $$('.mobile-nav-link', menu).forEach((link) => {
        link.addEventListener('click', () => {
          menu.classList.remove('open');
          btn.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        });
      });
      // Close on resize to desktop
      window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) {
          menu.classList.remove('open');
          btn.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Language toggles
    ['#lang-toggle', '#lang-toggle-mobile', '#lang-toggle-footer'].forEach((sel) => {
      const el = $(sel);
      if (el) el.addEventListener('click', toggleLanguage);
    });

    // Theme toggles
    ['#theme-toggle', '#theme-toggle-mobile'].forEach((sel) => {
      const el = $(sel);
      if (el) el.addEventListener('click', toggleTheme);
    });

    // Smooth anchor offset for fixed header
    $$('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const headerH = header ? header.offsetHeight : 80;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 10;
        window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
        // close mobile menu if open
        const menu = $('#mobile-menu');
        const btn = $('#mobile-menu-btn');
        if (menu && menu.classList.contains('open')) {
          menu.classList.remove('open');
          if (btn) { btn.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
        }
      });
    });
  }



  // -------------------- PORTFOLIO --------------------
  async function loadPortfolioData() {
    // Try loading the generated manifest (from local folder scan) first
    try {
      const res = await fetch('data/portfolio.json', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length) {
          portfolioProjects = data;
          return;
        }
      }
    } catch (_) {
      // Fallback to embedded data (works on file:// too)
    }
    if (Array.isArray(window.PORTFOLIO_PROJECTS) && window.PORTFOLIO_PROJECTS.length) {
      portfolioProjects = [...window.PORTFOLIO_PROJECTS];
    }
  }

  function renderPortfolio() {
    const grid = $('#portfolio-grid');
    const empty = $('#portfolio-empty');
    if (!grid) return;

    const items = activeFilter === 'all'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeFilter);

    grid.innerHTML = '';

    if (!items.length) {
      if (empty) empty.classList.remove('hidden');
      return;
    }
    if (empty) empty.classList.add('hidden');

    items.forEach((project) => {
      const loc = getLocalized(project);
      const card = document.createElement('article');
      card.className = 'project-card reveal visible'; // visible because we render dynamically
      card.setAttribute('data-category', project.category || 'all');

      const tagsHtml = (project.tags || []).slice(0, 5).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join('');
      const badge = project.featured ? `<span class="project-badge">${escapeHtml(t('portfolio.featured'))}</span>` : '';

      card.innerHTML = `
        <div class="project-media">
          <img class="project-image" src="${escapeAttr(project.image || '')}" alt="${escapeAttr(loc.name || 'Project')}" loading="lazy" />
          <div class="project-overlay"></div>
          ${badge}
        </div>
        <div class="project-body">
          <p class="project-type">${escapeHtml(loc.type || '')}</p>
          <h3 class="project-name">${escapeHtml(loc.name || '')}</h3>
          <p class="project-subtitle">${escapeHtml(loc.subtitle || '')}</p>
          <p class="project-desc">${escapeHtml(loc.description || '')}</p>
          <div class="project-tags">${tagsHtml}</div>
          <div class="project-actions">
            <button class="btn-outline project-details-btn" data-project-id="${escapeAttr(project.id)}">
              <span>${escapeHtml(t('portfolio.viewDetails'))}</span>
              <svg class="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      `;

      // Image error fallback
      const img = card.querySelector('.project-image');
      if (img) {
        img.addEventListener('error', () => {
          img.style.display = 'none';
          const media = card.querySelector('.project-media');
          if (media) {
            media.style.background = 'linear-gradient(135deg, #162038, #0f1a2e)';
            media.style.minHeight = '220px';
          }
        });
      }

      grid.appendChild(card);
    });

    // Wire detail buttons
    $$('.project-details-btn', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-project-id');
        const project = portfolioProjects.find((p) => p.id === id);
        if (project) openModal(project);
      });
    });
  }

  function initFilters() {
    const container = $('#portfolio-filters');
    if (!container) return;
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      activeFilter = btn.getAttribute('data-filter') || 'all';
      $$('.filter-btn', container).forEach((b) => b.classList.toggle('active', b === btn));
      renderPortfolio();
    });
  }

  // -------------------- MODAL --------------------
  function openModal(project) {
    const modal = $('#project-modal');
    if (!modal) return;
    const loc = getLocalized(project);

    $('#modal-image').src = project.image || '';
    $('#modal-image').alt = loc.name || 'Project';
    $('#modal-type').textContent = loc.type || '';
    $('#modal-title').textContent = loc.name || '';
    $('#modal-subtitle').textContent = loc.subtitle || '';
    $('#modal-desc').textContent = loc.description || '';

    const highlights = $('#modal-highlights');
    highlights.innerHTML = '';
    (loc.highlights || []).forEach((h) => {
      const li = document.createElement('li');
      li.textContent = h;
      highlights.appendChild(li);
    });

    const tags = $('#modal-tags');
    tags.innerHTML = '';
    (project.tags || []).forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tag;
      tags.appendChild(span);
    });

    const sourceWrap = $('#modal-source-wrap');
    const source = $('#modal-source');
    if (project.sourcePath) {
      source.textContent = project.sourcePath;
      sourceWrap.style.display = '';
    } else {
      sourceWrap.style.display = 'none';
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // focus close button
    const closeBtn = $('#modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const modal = $('#project-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initModal() {
    const backdrop = $('#modal-backdrop');
    const closeBtn = $('#modal-close');
    const modalCta = $('#modal-cta');
    if (backdrop) backdrop.addEventListener('click', closeModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (modalCta) modalCta.addEventListener('click', () => { closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  // -------------------- SCROLL REVEAL --------------------
  function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('visible'));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => obs.observe(el));
  }

  // -------------------- COUNTERS --------------------
  function initCounters() {
    const counters = $$('[data-counter]');
    if (!counters.length) return;

    const animate = (el) => {
      const target = Number(el.getAttribute('data-counter') || 0);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1600;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        // ease out
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(eased * target);
        el.textContent = value + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animate);
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => obs.observe(el));
  }

  // -------------------- CONTACT FORM --------------------
  function initContactForm() {
    const form = $('#contact-form');
    const feedback = $('#form-feedback');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = ($('#name').value || '').trim();
      const email = ($('#email').value || '').trim();
      const service = ($('#service').value || '').trim();
      const message = ($('#message').value || '').trim();

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !email || !service || !message || !emailOk) {
        if (feedback) {
          feedback.textContent = t('contact.form.error');
          feedback.className = 'form-feedback error';
        }
        return;
      }

      const serviceLabel = $('#service').options[$('#service').selectedIndex]?.text || service;
      const subject = encodeURIComponent(`[Wisc] New Project Inquiry - ${serviceLabel}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nService: ${serviceLabel}\n\nProject Details:\n${message}\n`
      );

      if (feedback) {
        feedback.textContent = t('contact.form.sending');
        feedback.className = 'form-feedback';
      }

      // Open mail client
      window.location.href = `mailto:k.sheta33@gmail.com?subject=${subject}&body=${body}`;

      setTimeout(() => {
        if (feedback) {
          feedback.textContent = t('contact.form.success');
          feedback.className = 'form-feedback';
        }
        form.reset();
      }, 600);
    });
  }

  // -------------------- UTIL --------------------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  function escapeAttr(str) {
    return escapeHtml(str).replace(/`/g, '&#96;');
  }

  // -------------------- INIT --------------------
  async function init() {
    // Footer year
    const yearEl = $('#footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initHeader();
    initFilters();
    initModal();
    initContactForm();

    await loadPortfolioData();
    applyTranslations(); // also renders portfolio

    // Reveal after initial render
    initReveal();
    initCounters();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

