import {env} from "@/lib/env";
import {siteConfig} from "@/lib/site";

const faqItems = [
  {
    question: "آیا یادینو همین حالا به بک‌اند متصل است؟",
    answer: "خیر. این نسخه با داده‌های آزمایشی ساخته شده اما ساختار آن برای اتصال سریع به API و سرویس‌های واقعی آماده است.",
  },
  {
    question: "آیا می‌توان بعداً چند زبان به محصول اضافه کرد؟",
    answer: "بله. لایه ترجمه با next-intl چیده شده تا اضافه‌کردن زبان‌های جدید در فازهای بعدی ساده باشد.",
  },
  {
    question: "این محصول برای چه کسانی طراحی شده است؟",
    answer: "برای مدرس‌ها، استادان، تولیدکنندگان محتوا، تیم‌های آموزشی و سازمان‌هایی که به خروجی سریع و باکیفیت نیاز دارند.",
  },
];

export function HomeStructuredData() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: siteConfig.englishName,
    description: siteConfig.description,
    inLanguage: "fa-IR",
    url: env.siteUrl ?? undefined,
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    inLanguage: "fa-IR",
    description: siteConfig.description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "IRR",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(websiteSchema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(softwareSchema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqSchema)}} />
    </>
  );
}
