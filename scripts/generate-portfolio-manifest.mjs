#!/usr/bin/env node
/**
 * Generates data/portfolio.json by scanning local portfolio project folders.
 *
 * Usage:
 *   node scripts/generate-portfolio-manifest.mjs
 *
 * It scans the configured project directories, extracts basic metadata
 * (name, description hints, images), copies discovered images into
 * assets/portfolio/<project-id>/, and writes data/portfolio.json.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const PROJECTS = [
  {
    id: 'centeral',
    sourcePath: 'D:\\_WISC\\WISC\\portfolio\\centeral',
    category: 'web',
    featured: true,
    tags: ['.NET 8', 'Angular SSR', 'SQL Server', 'EF Core', 'TypeScript'],
    fallbackImage: 'assets/portfolio/centeral-cover.svg',
    en: {
      name: 'Centeral',
      subtitle: 'Mobile Store Marketplace',
      type: 'Web Platform / E-Commerce',
      description:
        'A full-stack mobile store marketplace platform built for scale. It includes a rich product catalog with variants, inventory management, cart and checkout, discounts and promotions, installment plans, an SEO engine, and a powerful admin dashboard — all delivered with bilingual (Arabic/English) support.',
      highlights: [
        'Product catalog, variants & inventory',
        'Cart, checkout, discounts & installments',
        'Admin dashboard & SEO management',
        'Bilingual AR/EN with SSR'
      ]
    },
    ar: {
      name: 'سنترال',
      subtitle: 'منصة متجر الهواتف والسوق الإلكتروني',
      type: 'منصة ويب / تجارة إلكترونية',
      description:
        'منصة سوق إلكتروني متكاملة لمتاجر الهواتف مصممة للتوسع. تتضمن كتالوج منتجات مع المتغيرات، وإدارة المخزون، وسلة الشراء والدفع، والخصومات والعروض، وخطط التقسيط، ومحرك تحسين محركات البحث (SEO)، ولوحة تحكم إدارية قوية — مع دعم كامل للغتين العربية والإنجليزية.',
      highlights: [
        'كتالوج منتجات ومتغيرات ومخزون',
        'سلة شراء ودفع وخصومات وتقسيط',
        'لوحة تحكم إدارية وإدارة SEO',
        'دعم ثنائي اللغة AR/EN مع SSR'
      ]
    }
  },
  {
    id: 'sms',
    sourcePath: 'D:\\_WISC\\WISC\\portfolio\\SMS\\SMS',
    category: 'system',
    featured: true,
    tags: ['.NET', 'Angular', 'Tailwind CSS', 'Mobile App', 'Multi-Tenant'],
    fallbackImage: 'assets/portfolio/sms-cover.svg',
    en: {
      name: 'SMS',
      subtitle: 'Student Management System',
      type: 'Enterprise System / EdTech',
      description:
        'A comprehensive multi-tenant student management system that covers the full academic journey: admissions, scheduling, attendance, grading and assessments, fees and billing, communication and notifications, and reports and analytics. Includes a web portal and a mobile app with secure role-based access.',
      highlights: [
        'Admissions, profiles & scheduling',
        'Attendance, grading & assessments',
        'Fees, billing & notifications',
        'Multi-tenant with web & mobile apps'
      ]
    },
    ar: {
      name: 'SMS',
      subtitle: 'نظام إدارة الطلاب',
      type: 'نظام مؤسسي / تعليم إلكتروني',
      description:
        'نظام شامل ومتعدد المؤسسات لإدارة الطلاب يغطي الرحلة الأكاديمية بالكامل: القبول والتسجيل، الجداول والحضور، الدرجات والتقييمات، الرسوم والفوترة، التواصل والإشعارات، والتقارير والتحليلات. يتضمن بوابة ويب وتطبيق جوال مع صلاحيات آمنة حسب الدور.',
      highlights: [
        'القبول والملفات والجداول',
        'الحضور والدرجات والتقييمات',
        'الرسوم والفوترة والإشعارات',
        'متعدد المؤسسات مع ويب وجوال'
      ]
    }
  },
  {
    id: 'mms',
    sourcePath: 'D:\\_WISC\\WISC\\portfolio\\MMS',
    category: 'web',
    featured: true,
    tags: ['.NET', 'Angular', 'SQL Server', 'REST API', 'Responsive'],
    fallbackImage: 'assets/portfolio/mms-cover.svg',
    en: {
      name: 'MMS',
      subtitle: 'Market Management System',
      type: 'Web Platform / Retail Management',
      description:
        'A comprehensive market management system designed for retail stores and showrooms/exhibitions. It centralizes product catalog and display, variants and categories, stock and inventory tracking, pricing and offers, branch and showroom management, and sales/order workflows — giving teams a clear, efficient way to manage and showcase products.',
      highlights: [
        'Product catalog, categories & variants',
        'Stock, pricing & offers management',
        'Branches, showrooms & product display',
        'Sales and order workflows'
      ]
    },
    ar: {
      name: 'MMS',
      subtitle: 'نظام إدارة المحلات والمعارض',
      type: 'منصة ويب / إدارة التجزئة',
      description:
        'نظام متكامل لإدارة المحلات والمعارض مصمم لعرض المنتجات وإدارتها بكفاءة. يوفّر كتالوج منتجات احترافيًا مع التصنيفات والمتغيرات، وتتبع المخزون والكميات، وإدارة الأسعار والعروض، وإدارة الفروع والمعارض، ومسارات البيع والطلبات — مما يمنح الفرق طريقة واضحة ومنظمة لإدارة المنتجات وعرضها.',
      highlights: [
        'كتالوج منتجات وتصنيفات ومتغيرات',
        'إدارة المخزون والأسعار والعروض',
        'إدارة الفروع والمعارض وعرض المنتجات',
        'مسارات البيع وإدارة الطلبات'
      ]
    }
  }
];

const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg']);
const IGNORE_DIRS = new Set(['node_modules', '.git', 'bin', 'obj', 'dist', '.angular', '.next', 'build', 'out']);

function walk(dir, maxDepth = 4, depth = 0, out = []) {
  if (depth > maxDepth) return out;
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return out; }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (IGNORE_DIRS.has(entry.name)) continue;
      walk(full, maxDepth, depth + 1, out);
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

function findImages(sourcePath) {
  const files = walk(sourcePath, 4);
  return files
    .filter((f) => IMAGE_EXTS.has(path.extname(f).toLowerCase()))
    .filter((f) => {
      try { if (fs.statSync(f).size < 5 * 1024) return false; } catch { return false; }
      const base = path.basename(f).toLowerCase();
      if (base.includes('favicon')) return false;
      return true;
    })
    .sort((a, b) => {
      const score = (p) => {
        const s = p.toLowerCase();
        let n = 0;
        if (s.includes('screenshot')) n += 10;
        if (s.includes('cover')) n += 8;
        if (s.includes('preview')) n += 7;
        if (s.includes('landing')) n += 5;
        if (s.includes('docs') || s.includes('assets') || s.includes('public')) n += 2;
        return -n;
      };
      return score(a) - score(b);
    });
}

function findReadme(sourcePath) {
  const candidates = ['README.md', 'readme.md', 'CONTEXT.md', 'Docs/CONTEXT.md'];
  for (const rel of candidates) {
    const full = path.join(sourcePath, rel);
    if (fs.existsSync(full)) return full;
  }
  return null;
}

function extractFirstParagraph(filePath) {
  try {
    const text = fs.readFileSync(filePath, 'utf8')
      .replace(/\r/g, '')
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#') && !l.startsWith('```') && !l.startsWith('|') && !l.startsWith('-') && !l.startsWith('*'))
      .slice(0, 6)
      .join(' ');
    return text.slice(0, 400).trim();
  } catch {
    return '';
  }
}

function copyImageToAssets(src, projectId, index) {
  const ext = path.extname(src).toLowerCase();
  const destDir = path.join(ROOT, 'assets', 'portfolio', projectId);
  fs.mkdirSync(destDir, { recursive: true });
  const destName = `image-${index + 1}${ext}`;
  const dest = path.join(destDir, destName);
  fs.copyFileSync(src, dest);
  return `assets/portfolio/${projectId}/${destName}`.replace(/\\/g, '/');
}

function buildManifest() {
  const manifest = [];
  for (const project of PROJECTS) {
    const exists = fs.existsSync(project.sourcePath);
    const entry = {
      id: project.id,
      sourcePath: project.sourcePath,
      sourceFound: exists,
      image: project.fallbackImage,
      category: project.category,
      featured: project.featured,
      tags: project.tags,
      en: { ...project.en },
      ar: { ...project.ar }
    };

    if (exists) {
      const readme = findReadme(project.sourcePath);
      if (readme) {
        const snippet = extractFirstParagraph(readme);
        if (snippet && snippet.length > 60 && project.en.description.length < 60) {
          entry.en.description = snippet;
        }
        entry.readmeSource = path.relative(project.sourcePath, readme).replace(/\\/g, '/');
      }
      const images = findImages(project.sourcePath);
      const copied = [];
      images.slice(0, 6).forEach((img, i) => {
        try { copied.push(copyImageToAssets(img, project.id, i)); } catch { /* ignore */ }
      });
      if (copied.length > 0) {
        entry.images = copied;
        entry.discoveredImages = copied;
      }
    }

    manifest.push(entry);
  }
  return manifest;
}

function main() {
  const manifest = buildManifest();
  const outPath = path.join(ROOT, 'data', 'portfolio.json');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2), 'utf8');
  console.log(`Generated ${outPath}`);
  console.log(`Projects: ${manifest.length}`);
  for (const p of manifest) {
    console.log(`- ${p.id}: sourceFound=${p.sourceFound} image=${p.image} discovered=${(p.discoveredImages || []).length}`);
  }
}

main();
