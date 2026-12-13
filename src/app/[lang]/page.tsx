import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Mail,
  Phone,
  Factory,
  Package,
  Cpu,
  Sprout,
  Award,
  ShieldCheck,
  Recycle,
  ArrowRight,
  ChevronRight,
  MessageSquare,
} from "lucide-react";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { FacilityGallery, type GalleryPhoto } from "@/components/FacilityGallery";
import { ProductCatalog } from "@/components/ProductCatalog";
import { MinimalContactSection } from "@/components/MinimalContactSection";
import { assetUrl } from "@/lib/assets";

interface SiteShowcaseCopy {
  breadcrumbHome: string;
  breadcrumbGroup: string;
  breadcrumbSite: string;
  heroTitle: string;
  heroSubtitle: string;
  contactCardTitle: string;
  legalEntityLabel: string;
  factoryPhoneLabel: string;
  emailAction: string;
  techCardTitle: string;
  techPills: string[];
  certificationsTitle: string;
  certifications: { code: string; sub: string }[];
  machineParkTitle: string;
  machineParkBullets: string[];
  machineParkCta: string;
  galleryEyebrow: string;
  galleryTitle: string;
  gallerySubtitle: string;
  featuredPhotos: GalleryPhoto[];
  gridPhotos: GalleryPhoto[];
}

const showcaseByLang: Record<Locale, SiteShowcaseCopy> = {
  fr: {
    breadcrumbHome: "Accueil",
    breadcrumbGroup: "Implantation",
    breadcrumbSite: "Befaplast Maroc",
    heroTitle: "BEFAPLAST MAROC",
    heroSubtitle:
      "Casablanca – Mohammedia · Injection plastique de précision, thermoformage & emballage industriel",
    contactCardTitle: "CONTACT",
    legalEntityLabel: "ENTITÉ JURIDIQUE",
    factoryPhoneLabel: "Numéro de téléphone usine",
    emailAction: "Nous écrire",
    techCardTitle: "TECHNOLOGIES ET SPÉCIALITÉS",
    techPills: [
      "INJECTION PLASTIQUE",
      "THERMOFORMAGE",
      "EMBALLAGE INDUSTRIEL",
      "MOULES & OUTILLAGE",
    ],
    certificationsTitle: "Certifications & Engagement Qualité",
    certifications: [
      { code: "ISO 9001", sub: "Démarche Qualité" },
      { code: "± 0,05 mm", sub: "Métrologie Lots" },
      { code: "rPP / rPET", sub: "Éco-Plasturgie" },
    ],
    machineParkTitle: "PARC MACHINES",
    machineParkBullets: [
      "Presses à injecter thermoplastiques — capacité de 50 à 450 Tonnes avec robots de déchargement",
      "Lignes de thermoformage automatique — épaisseurs de 0,25 à 6 mm (format jusqu'à 1 200 × 800 mm)",
      "Fabrication de plateaux de manutention ESD, calages antichocs et blisters PET / rPET",
      "Unité industrielle à Douar Ouled Bouaziz, Sidi Hajjaj, Oued Hassar, Tit Mellil — Casablanca",
      "Atelier dédié maintenance préventive des moules et ajustage CNC",
      "Laboratoire interne de contrôle dimensionnel, pondéral et traçabilité matière",
      "Station de broyage et valorisation en boucle fermée des chutes de production",
    ],
    machineParkCta: "Explorer nos expertises & polymères",
    galleryEyebrow: "VISITE DE L'USINE · MOHAMMEDIA",
    galleryTitle: "Au cœur de nos ateliers de production",
    gallerySubtitle:
      "Découvrez nos lignes d'injection, postes d'assemblage, contrôles qualité et réalisations industrielles.",
    featuredPhotos: [
      {
        src: "/images/plant-floor-bright.jpg",
        tag: "Atelier Injection",
        caption: "Hall d'injection thermoplastique automatisé — BEFAPLAST Mohammedia",
      },
      {
        src: "/images/assembly-workstation.jpg",
        tag: "Assemblage & Finition",
        caption: "Poste d'assemblage et de contrôle fonctionnel des pièces techniques — BEFAPLAST",
      },
      {
        src: "/images/quality-inspection-lab.jpg",
        tag: "Contrôle Qualité",
        caption: "Contrôle qualité dimensionnel et validation lot par lot — BEFAPLAST",
      },
    ],
    gridPhotos: [
      {
        src: "/images/injection-precision.jpg",
        tag: "Injection Technique",
        caption: "Boîtiers, engrenages et fixations haute précision",
      },
      {
        src: "/images/thermoforming-packaging.jpg",
        tag: "Thermoformage",
        caption: "Bacs PEHD et plateaux alvéolés de manutention",
      },
      {
        src: "/images/blisters-packaging.jpg",
        tag: "Emballage PET",
        caption: "Blisters et calages transparents sur mesure",
      },
      {
        src: "/images/mold-engineering.jpg",
        tag: "Outillage & Moules",
        caption: "Moules multi-empreintes en acier usiné CNC",
      },
      {
        src: "/images/quality-sustainability.jpg",
        tag: "Matières & RSE",
        caption: "Polymères techniques vierges et résines recyclées rPP / rPET",
      },
      {
        src: "/images/hero-facility.jpg",
        tag: "Automatisation",
        caption: "Îlots robotisés et presses nouvelle génération",
      },
    ],
  },
  en: {
    breadcrumbHome: "Home",
    breadcrumbGroup: "Facility",
    breadcrumbSite: "Befaplast Morocco",
    heroTitle: "BEFAPLAST MOROCCO",
    heroSubtitle:
      "Casablanca – Mohammedia · Precision Plastic Injection Molding, Thermoforming & Industrial Packaging",
    contactCardTitle: "CONTACT",
    legalEntityLabel: "LEGAL ENTITY",
    factoryPhoneLabel: "Plant phone number",
    emailAction: "Email us",
    techCardTitle: "TECHNOLOGIES AND SPECIALTIES",
    techPills: [
      "PLASTIC INJECTION",
      "THERMOFORMING",
      "INDUSTRIAL PACKAGING",
      "MOLDS & TOOLING",
    ],
    certificationsTitle: "Certifications & Quality Standards",
    certifications: [
      { code: "ISO 9001", sub: "Quality System" },
      { code: "± 0.05 mm", sub: "Batch Metrology" },
      { code: "rPP / rPET", sub: "Circular Plastics" },
    ],
    machineParkTitle: "MACHINE PARK",
    machineParkBullets: [
      "Thermoplastic injection presses — 50 to 450 Tons clamping force with robotic pick-and-place",
      "Automated thermoforming lines — 0.25 to 6 mm sheet thickness (up to 1,200 × 800 mm)",
      "ESD handling trays, shock-absorbing dunnage inserts, and crystal PET / rPET blisters",
      "Industrial plant in Douar Ouled Bouaziz, Sidi Hajjaj, Oued Hassar, Tit Mellil — Casablanca",
      "Dedicated mold maintenance workshop and precision CNC adjustments",
      "In-house dimensional metrology, weight verification, and full polymer lot traceability",
      "Closed-loop internal regrinding station for zero-waste production runs",
    ],
    machineParkCta: "Explore capabilities & polymers",
    galleryEyebrow: "PLANT TOUR · MOHAMMEDIA",
    galleryTitle: "Inside our manufacturing workshops",
    gallerySubtitle:
      "Tour our injection bays, technical assembly lines, quality control benches, and industrial output.",
    featuredPhotos: [
      {
        src: "/images/plant-floor-bright.jpg",
        tag: "Injection Hall",
        caption: "Automated thermoplastic injection molding floor — BEFAPLAST Mohammedia",
      },
      {
        src: "/images/assembly-workstation.jpg",
        tag: "Assembly & Finishing",
        caption: "Technical assembly and functional inspection workstation — BEFAPLAST",
      },
      {
        src: "/images/quality-inspection-lab.jpg",
        tag: "Quality Control",
        caption: "Dimensional quality inspection and batch sign-off — BEFAPLAST",
      },
    ],
    gridPhotos: [
      {
        src: "/images/injection-precision.jpg",
        tag: "Technical Injection",
        caption: "Precision enclosures, gears, and engineered fasteners",
      },
      {
        src: "/images/thermoforming-packaging.jpg",
        tag: "Thermoforming",
        caption: "HDPE crates and custom-pocketed handling trays",
      },
      {
        src: "/images/blisters-packaging.jpg",
        tag: "PET Packaging",
        caption: "Crystal-clear industrial blisters and protective inserts",
      },
      {
        src: "/images/mold-engineering.jpg",
        tag: "Tooling & Molds",
        caption: "CNC-machined multi-cavity stainless steel molds",
      },
      {
        src: "/images/quality-sustainability.jpg",
        tag: "Materials & ESG",
        caption: "Virgin engineering polymers and recycled rPP / rPET grades",
      },
      {
        src: "/images/hero-facility.jpg",
        tag: "Automation",
        caption: "Robotic cells and next-generation molding presses",
      },
    ],
  },
  ar: {
    breadcrumbHome: "الرئيسية",
    breadcrumbGroup: "الموقع الصناعي",
    breadcrumbSite: "بيفابلاست المغرب",
    heroTitle: "BEFAPLAST المغرب",
    heroSubtitle:
      "الدار البيضاء – المحمدية · الحقن البلاستيكي الدقيق، التشكيل الحراري والتغليف الصناعي",
    contactCardTitle: "بيانات الاتصال",
    legalEntityLabel: "الكيان القانوني",
    factoryPhoneLabel: "هاتف المصنع",
    emailAction: "راسلنا عبر البريد",
    techCardTitle: "التقنيات والتخصصات",
    techPills: [
      "الحقن البلاستيكي",
      "التشكيل الحراري",
      "التغليف الصناعي",
      "القوالب والأدوات",
    ],
    certificationsTitle: "الشهادات ومعايير الجودة",
    certifications: [
      { code: "ISO 9001", sub: "نظام الجودة" },
      { code: "± 0,05 مم", sub: "المترولوجيا" },
      { code: "rPP / rPET", sub: "بلاستيك مستدام" },
    ],
    machineParkTitle: "حظيرة الآلات",
    machineParkBullets: [
      "مكابس حقن بلاستيكي بقدرة من 50 إلى 450 طن مزودة بروبوتات تفريغ آلي",
      "خطوط تشكيل حراري أوتوماتيكية بسماكات من 0,25 إلى 6 مم (حتى أبعاد 1,200 × 800 مم)",
      "تصنيع صواني المناولة المضادة للكهرباء الساكنة ESD وحشوات الحماية وعبوات PET / rPET",
      "وحدة صناعية بدوار أولاد بوعزيز، سيدي حجاج، واد حصار، تيط مليل — الدار البيضاء",
      "ورشة مخصصة للصيانة الوقائية للقوالب والضبط الدقيق CNC",
      "مختبر داخلي للقياس المتري ومراقبة الوزن والتتبع الكامل لدفعات البوليمر",
      "محطة طحن وإعادة تثمين داخلية في دائرة مغلقة لبقايا الإنتاج",
    ],
    machineParkCta: "استكشاف الخبرات والبوليمرات",
    galleryEyebrow: "جولة داخل المصنع · المحمدية",
    galleryTitle: "في قلب ورشات الإنتاج لدينا",
    gallerySubtitle:
      "اكتشفوا خطوط الحقن البلاستيكي، محطات التجميع، مراقبة الجودة ومنتجاتنا الصناعية.",
    featuredPhotos: [
      {
        src: "/images/plant-floor-bright.jpg",
        tag: "ورشة الحقن",
        caption: "قاعة الحقن البلاستيكي الآلي — BEFAPLAST المحمدية",
      },
      {
        src: "/images/assembly-workstation.jpg",
        tag: "التجميع والتشطيب",
        caption: "محطة تجميع وفحص القطع التقنية الصناعية — BEFAPLAST",
      },
      {
        src: "/images/quality-inspection-lab.jpg",
        tag: "مراقبة الجودة",
        caption: "الفحص المتري الدقيق واعتماد الجودة لكل دفعة — BEFAPLAST",
      },
    ],
    gridPhotos: [
      {
        src: "/images/injection-precision.jpg",
        tag: "الحقن التقني",
        caption: "علب، تروس ومكونات تثبيت صناعية عالية الدقة",
      },
      {
        src: "/images/thermoforming-packaging.jpg",
        tag: "التشكيل الحراري",
        caption: "صناديق PEHD وصواني مناولة متعددة التجاويف",
      },
      {
        src: "/images/blisters-packaging.jpg",
        tag: "تغليف PET",
        caption: "عبوات شفافة وحشوات حماية صناعية حسب الطلب",
      },
      {
        src: "/images/mold-engineering.jpg",
        tag: "القوالب الدقيقة",
        caption: "قوالب متعددة التجاويف من الفولاذ المصقول CNC",
      },
      {
        src: "/images/quality-sustainability.jpg",
        tag: "المواد والاستدامة",
        caption: "بوليمرات تقنية بكر وراتنجات معاد تدويرها rPP / rPET",
      },
      {
        src: "/images/hero-facility.jpg",
        tag: "الأتمتة الصناعية",
        caption: "خلايا روبوتية ومكابس حقن من الجيل الجديد",
      },
    ],
  },
};

const sectorIconList = [Factory, Package, Cpu, Sprout];
const certIcons = [Award, ShieldCheck, Recycle];

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const s = showcaseByLang[lang];

  return (
    <div className="flex flex-col bg-white">
      {/* 1. CLAYENS-INSPIRED PHOTOGRAPHIC SITE BANNER WITH EMERALD ARCHITECTURAL RIBBON */}
      <section className="relative w-full h-[300px] sm:h-[360px] lg:h-[400px] overflow-hidden bg-[#062019]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetUrl("/images/factory-exterior.jpg")}
          alt={s.heroTitle}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Clean subtle architectural gradient scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#062019]/55 via-[#062019]/45 to-[#062019]/75" />

        {/* Signature centered emerald architectural highlight bar (echoing Clayens ribbon in vibrant emerald) */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 w-40 sm:w-56 bg-[#059669]/45 mix-blend-multiply pointer-events-none"
        />

        <div className="relative z-10 mx-auto max-w-6xl h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-between py-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-100/90"
          >
            <Link href={`/${lang}`} className="hover:text-white transition-colors">
              {s.breadcrumbHome}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#6EE7B7] rtl:rotate-180" />
            <span>{s.breadcrumbGroup}</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#6EE7B7] rtl:rotate-180" />
            <span className="text-white font-semibold">{s.breadcrumbSite}</span>
          </nav>

          {/* Centered Bold Title */}
          <div className="text-center max-w-3xl mx-auto my-auto px-2">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold uppercase tracking-[0.06em] text-white drop-shadow-md">
              {s.heroTitle}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-emerald-50/95 font-medium drop-shadow-xs">
              {s.heroSubtitle}
            </p>
          </div>

          <div className="h-4" />
        </div>

        {/* Crisp white architectural chevron notch at bottom edge */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 flex justify-center pointer-events-none"
        >
          <div className="w-0 h-0 border-l-[24px] border-l-transparent border-r-[24px] border-r-transparent border-b-[18px] border-b-white" />
        </div>
      </section>

      {/* 2. TWO-COLUMN FLOATING WHITE CARDS: CONTACT + TECHNOLOGIES & CERTIFICATIONS */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Left Floating Card: CONTACT */}
            <div className="lg:col-span-4 rounded-xl bg-white border border-slate-200/80 shadow-lg shadow-slate-900/[0.05] p-7 flex flex-col justify-between">
              <div>
                <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#0F2942] pb-3 border-b border-slate-100">
                  {s.contactCardTitle}
                </h2>

                <div className="mt-5 space-y-3.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      {dict.contactInfo.addressLabel}
                    </p>
                    <p className="font-semibold text-[#0F2942] mt-0.5">
                      {dict.contactInfo.addressValue}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      {dict.contactInfo.factoryLabel}
                    </p>
                    <p className="font-semibold text-[#0F2942] mt-0.5">
                      {dict.contactInfo.factoryValue}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      {s.legalEntityLabel}
                    </p>
                    <p className="font-bold text-slate-700 mt-0.5">BEFAPLAST SARL</p>
                  </div>

                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      {dict.contactInfo.iceLabel}
                    </p>
                    <p dir="ltr" className="font-mono font-bold text-[#0F2942] mt-0.5">
                      {dict.contactInfo.iceValue}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-500">
                      {s.factoryPhoneLabel}
                    </p>
                    <a
                      href="tel:+212661518727"
                      dir="ltr"
                      className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-sm font-bold text-[#0F2942] hover:text-[#059669] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#059669]" />
                      {dict.contactInfo.phoneValue}
                    </a>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-500">
                      {dict.contactInfo.emailLabel}
                    </p>
                    <a
                      href="mailto:befaplast@gmail.com"
                      dir="ltr"
                      className="mt-0.5 inline-block text-xs font-semibold text-[#059669] hover:underline"
                    >
                      {dict.contactInfo.emailValue}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4">
                <a
                  href="#contactez-nous"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#059669] hover:text-[#047857] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{s.emailAction}</span>
                </a>
                <a
                  href="https://wa.me/212661518727"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-[#059669] transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Floating Card: TECHNOLOGIES, SECTORS & CERTIFICATIONS */}
            <div className="lg:col-span-8 rounded-xl bg-white border border-slate-200/80 shadow-lg shadow-slate-900/[0.05] p-7 flex flex-col justify-between space-y-6">
              <div>
                <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#0F2942] pb-3 border-b border-slate-100">
                  {s.techCardTitle}
                </h2>

                {/* Technology Pills (Clayens style in crisp emerald-slate) */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.techPills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded bg-[#0F2942] text-white px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                {/* Sectors Row with Vibrant Emerald Icons */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {dict.sectors.items.map((sector, idx) => {
                    const Icon = sectorIconList[idx] ?? Factory;
                    return (
                      <div
                        key={sector.id}
                        className="flex items-center gap-2.5 text-xs sm:text-[13px] font-semibold text-[#059669]"
                      >
                        <span className="w-7 h-7 rounded-md bg-emerald-50 border border-emerald-200/80 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#059669]" />
                        </span>
                        <span>{sector.title}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Certifications Row */}
              <div className="pt-5 border-t border-slate-100">
                <p className="text-xs font-bold text-[#0F2942] mb-3">
                  {s.certificationsTitle}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {s.certifications.map((cert, idx) => {
                    const Icon = certIcons[idx] ?? Award;
                    return (
                      <div
                        key={cert.code}
                        className="inline-flex items-center gap-2.5 rounded-lg border border-emerald-200/90 bg-emerald-50/50 px-3.5 py-2"
                      >
                        <Icon className="w-5 h-5 text-[#059669] shrink-0" />
                        <div className="leading-tight">
                          <p
                            dir="ltr"
                            className="font-mono text-xs font-extrabold text-[#0F2942]"
                          >
                            {cert.code}
                          </p>
                          <p className="text-[10.5px] text-slate-600">
                            {cert.sub}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 3. SIGNATURE ELEVATED WHITE "PARC MACHINES" SPLIT CARD */}
          <div className="mt-10 rounded-xl bg-white border border-slate-200/80 shadow-lg shadow-slate-900/[0.06] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[260px] bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl("/images/plant-floor-bright.jpg")}
                  alt={s.machineParkTitle}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold italic uppercase tracking-wide text-[#0F2942]">
                    {s.machineParkTitle}
                  </h2>

                  <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {s.machineParkBullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#059669] shrink-0 mt-2" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <Link
                    href={`/${lang}/expertises`}
                    className="inline-flex items-center gap-2 rounded-md bg-[#059669] hover:bg-[#047857] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider shadow-xs transition-colors"
                  >
                    <span>{s.machineParkCta}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EDITORIAL FACTORY TOUR: 3 LARGE FEATURE PHOTOS + 3-COLUMN INTERACTIVE GALLERY */}
      <FacilityGallery
        featured={s.featuredPhotos}
        grid={s.gridPhotos}
        eyebrow={s.galleryEyebrow}
        title={s.galleryTitle}
        subtitle={s.gallerySubtitle}
      />

      {/* 5. SOLUTIONS & PRODUCTS CATALOG ON CLEAN AIRY LIGHT GREEN TINT */}
      <section className="py-16 lg:py-24 bg-[#F6FAF8] border-y border-emerald-900/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#059669]">
                {dict.products.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0F2942] tracking-tight">
                {dict.products.title}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {dict.products.subtitle}
              </p>
            </div>
            <Link
              href={`/${lang}/produits`}
              className="inline-flex items-center gap-2 rounded-md border border-emerald-700/25 bg-white hover:border-[#059669] hover:text-[#059669] text-[#0F2942] px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
            >
              <span>{dict.products.viewCatalog}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <ProductCatalog lang={lang} dict={dict} />
        </div>
      </section>

      {/* 6. CLAYENS-STYLE MINIMALIST CONTACT FORM + SPONTANEOUS APPLICATIONS */}
      <MinimalContactSection lang={lang} dict={dict} />
    </div>
  );
}
