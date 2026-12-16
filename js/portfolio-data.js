/**
 * Portfolio data extracted from local project directories:
 *  - D:\_WISC\WISC\portfolio\centeral
 *  - D:\_WISC\WISC\portfolio\SMS\SMS
 *  - D:\_WISC\WISC\portfolio\MMS (placeholder source path / add your project here)
 *
 * This file is used as the built-in data source. The page also attempts to
 * load ./data/portfolio.json (which can be regenerated with
 * `node scripts/generate-portfolio-manifest.mjs`).
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "centeral",
    sourcePath: "D:\\_WISC\\WISC\\portfolio\\centeral",
    image: "assets/portfolio/centeral-cover.svg",
    category: "web",
    featured: true,
    tags: [".NET 8", "Angular SSR", "SQL Server", "EF Core", "TypeScript"],
    en: {
      name: "Centeral",
      subtitle: "Mobile Store Marketplace",
      description:
        "A full-stack mobile store marketplace platform built for scale. It includes a rich product catalog with variants, inventory management, cart and checkout, discounts and promotions, installment plans, an SEO engine, and a powerful admin dashboard — all delivered with bilingual (Arabic/English) support.",
      type: "Web Platform / E-Commerce",
      highlights: [
        "Product catalog, variants & inventory",
        "Cart, checkout, discounts & installments",
        "Admin dashboard & SEO management",
        "Bilingual AR/EN with SSR"
      ]
    },
    ar: {
      name: "سنترال",
      subtitle: "منصة متجر الهواتف والسوق الإلكتروني",
      description:
        "منصة سوق إلكتروني متكاملة لمتاجر الهواتف مصممة للتوسع. تتضمن كتالوج منتجات مع المتغيرات، وإدارة المخزون، وسلة الشراء والدفع، والخصومات والعروض، وخطط التقسيط، ومحرك تحسين محركات البحث (SEO)، ولوحة تحكم إدارية قوية — مع دعم كامل للغتين العربية والإنجليزية.",
      type: "منصة ويب / تجارة إلكترونية",
      highlights: [
        "كتالوج منتجات ومتغيرات ومخزون",
        "سلة شراء ودفع وخصومات وتقسيط",
        "لوحة تحكم إدارية وإدارة SEO",
        "دعم ثنائي اللغة AR/EN مع SSR"
      ]
    }
  },
  {
    id: "sms",
    sourcePath: "D:\\_WISC\\WISC\\portfolio\\SMS\\SMS",
    image: "assets/portfolio/sms-cover.svg",
    category: "system",
    featured: true,
    tags: [".NET", "Angular", "Tailwind CSS", "Mobile App", "Multi-Tenant"],
    en: {
      name: "SMS",
      subtitle: "Student Management System",
      description:
        "A comprehensive multi-tenant student management system that covers the full academic journey: admissions, scheduling, attendance, grading and assessments, fees and billing, communication and notifications, and reports and analytics. Includes a web portal and a mobile app with secure role-based access.",
      type: "Enterprise System / EdTech",
      highlights: [
        "Admissions, profiles & scheduling",
        "Attendance, grading & assessments",
        "Fees, billing & notifications",
        "Multi-tenant with web & mobile apps"
      ]
    },
    ar: {
      name: "SMS",
      subtitle: "نظام إدارة الطلاب",
      description:
        "نظام شامل ومتعدد المؤسسات لإدارة الطلاب يغطي الرحلة الأكاديمية بالكامل: القبول والتسجيل، الجداول والحضور، الدرجات والتقييمات، الرسوم والفوترة، التواصل والإشعارات، والتقارير والتحليلات. يتضمن بوابة ويب وتطبيق جوال مع صلاحيات آمنة حسب الدور.",
      type: "نظام مؤسسي / تعليم إلكتروني",
      highlights: [
        "القبول والملفات والجداول",
        "الحضور والدرجات والتقييمات",
        "الرسوم والفوترة والإشعارات",
        "متعدد المؤسسات مع ويب وجوال"
      ]
    }
  },
  {
    id: "mms",
    sourcePath: "D:\\_WISC\\WISC\\portfolio\\MMS",
    image: "assets/portfolio/mms-cover.svg",
    category: "web",
    featured: true,
    tags: [".NET", "Angular", "SQL Server", "REST API", "Responsive"],
    en: {
      name: "MMS",
      subtitle: "Market Management System",
      description:
        "A comprehensive market management system designed for retail stores and showrooms/exhibitions. It centralizes product catalog and display, variants and categories, stock and inventory tracking, pricing and offers, branch and showroom management, and sales/order workflows — giving teams a clear, efficient way to manage and showcase products.",
      type: "Web Platform / Retail Management",
      highlights: [
        "Product catalog, categories & variants",
        "Stock, pricing & offers management",
        "Branches, showrooms & product display",
        "Sales and order workflows"
      ]
    },
    ar: {
      name: "MMS",
      subtitle: "نظام إدارة المحلات والمعارض",
      description:
        "نظام متكامل لإدارة المحلات والمعارض مصمم لعرض المنتجات وإدارتها بكفاءة. يوفّر كتالوج منتجات احترافيًا مع التصنيفات والمتغيرات، وتتبع المخزون والكميات، وإدارة الأسعار والعروض، وإدارة الفروع والمعارض، ومسارات البيع والطلبات — مما يمنح الفرق طريقة واضحة ومنظمة لإدارة المنتجات وعرضها.",
      type: "منصة ويب / إدارة التجزئة",
      highlights: [
        "كتالوج منتجات وتصنيفات ومتغيرات",
        "إدارة المخزون والأسعار والعروض",
        "إدارة الفروع والمعارض وعرض المنتجات",
        "مسارات البيع وإدارة الطلبات"
      ]
    }
  }
];
