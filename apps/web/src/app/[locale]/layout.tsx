import { Metadata } from 'next';
import { notFound } from 'next/navigation';

const locales = [
  'en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'pl', 'ru', 'ja',
  'zh-CN', 'zh-TW', 'ko', 'ar', 'he', 'hi', 'tr', 'vi', 'th',
  'id', 'ms', 'tl', 'sv', 'da', 'fi', 'no', 'cs', 'sk', 'hu', 'ro'
];

type Locale = (typeof locales)[number];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

interface PageProps {
  params: { locale: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = params;
  
  if (!locales.includes(locale as Locale)) {
    return {};
  }

  const titles: Record<string, string> = {
    en: 'PDF SaaS - Free Online PDF Tools',
    de: 'PDF SaaS - Kostenlose Online-PDF-Tools',
    fr: 'PDF SaaS - Outils PDF en ligne gratuits',
    es: 'PDF SaaS - Herramientas PDF en línea gratuitas',
    ja: 'PDF SaaS - 無料オンライン PDF ツール',
    ar: 'PDF SaaS - أدوات PDF مجانية عبر الإنترنت',
  };

  const descriptions: Record<string, string> = {
    en: 'Merge, split, compress, convert, and edit PDF files online for free. No registration required.',
    de: 'PDF-Dateien online kostenlos zusammenführen, teilen, komprimieren, konvertieren und bearbeiten.',
    fr: 'Fusionnez, divisez, compressez, convertissez et éditez des fichiers PDF en ligne gratuitement.',
    es: 'Fusione, divida, comprima, convierta y edite archivos PDF en línea gratis.',
    ja: 'PDF ファイルをオンラインで無料で結合、分割、圧縮、変換、編集できます。登録不要。',
    ar: 'دمج وتقسيم وضغط وتحويل وتعديل ملفات PDF عبر الإنترنت مجاناً.',
  };

  return {
    title: titles[locale] || titles.en,
    description: descriptions[locale] || descriptions.en,
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(
        locales.map((l) => [l, `/${l}`])
      ),
    },
    openGraph: {
      title: titles[locale] || titles.en,
      description: descriptions[locale] || descriptions.en,
      type: 'website',
      locale: locale.replace('-', '_'),
    },
    twitter: {
      card: 'summary_large_image',
      title: titles[locale] || titles.en,
      description: descriptions[locale] || descriptions.en,
    },
  };
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;
  
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const isRTL = ['ar', 'he'].includes(locale);

  return (
    <html lang={locale} dir={isRTL ? 'rtl' : 'ltr'}>
      <body className={isRTL ? 'font-arabic' : 'font-sans'}>
        {children}
      </body>
    </html>
  );
}
