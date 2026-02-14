import HeroSection from "@/components/HeroSection";
import ServiceSection from "@/components/ServiceSection";
import PopularModelsSection from "@/components/PopularModelsSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ProcessSection from "@/components/ProcessSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { getDictionary, type Locale } from "@/lib/i18n";
import { SITE_URL, SITE_NAME } from "@/lib/constants";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const localBusinessStructuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_NAME,
    description: dict.metadata.description,
    url: SITE_URL,
    telephone: "+60183954559",
    address: {
      "@type": "PostalAddress",
      streetAddress: "13, Jalan Metro Perdana Timur 2, Taman Usahawan Kepong",
      addressLocality: "Kepong",
      postalCode: "52100",
      addressRegion: "Kuala Lumpur",
      addressCountry: "MY",
    },
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "21:00",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessStructuredData),
        }}
      />
      <LanguageSwitcher currentLang={lang as Locale} />
      <main>
        <HeroSection t={dict.hero} />
        <ServiceSection t={dict.services} />
        <PopularModelsSection t={dict.models} />
        <WhyChooseUsSection t={dict.whyUs} />
        <ProcessSection t={dict.process} />
        <FAQSection t={dict.faq} />
        <CTASection t={dict.cta} />
      </main>
      <Footer t={dict.footer} />
    </>
  );
}
