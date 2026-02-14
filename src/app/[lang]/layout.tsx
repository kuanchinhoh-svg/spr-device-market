import { Geist, Geist_Mono } from "next/font/google";
import { locales, getDictionary, type Locale } from "@/lib/i18n";
import { SITE_URL, SITE_NAME } from "@/lib/constants";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import type { Metadata } from "next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return {
    title: dict.metadata.title,
    description: dict.metadata.description,
    keywords: [
      "buy phone Malaysia",
      "sell phone Malaysia",
      "trade-in phone Malaysia",
      "used phone Malaysia",
      "second hand phone",
      "iPhone Malaysia",
      "Samsung Malaysia",
      "smartphone deal Malaysia",
    ],
    authors: [{ name: SITE_NAME }],
    openGraph: {
      title: dict.metadata.title,
      description: dict.metadata.description,
      url: `${SITE_URL}/${lang}`,
      siteName: SITE_NAME,
      locale: lang === "zh" ? "zh_CN" : lang === "ms" ? "ms_MY" : "en_MY",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.metadata.title,
      description: dict.metadata.description,
    },
    alternates: {
      canonical: `${SITE_URL}/${lang}`,
      languages: {
        en: `${SITE_URL}/en`,
        zh: `${SITE_URL}/zh`,
        ms: `${SITE_URL}/ms`,
      },
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    <html lang={lang}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <WhatsAppFloatingButton
          label={lang === "zh" ? "立即咨询" : lang === "ms" ? "Sembang" : "Chat Now"}
        />
      </body>
    </html>
  );
}
