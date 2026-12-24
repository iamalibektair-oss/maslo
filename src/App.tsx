import {useEffect, useState} from 'react';
import {
  getInitialLanguage,
  persistAttributionFromUrl,
  persistLanguagePreference,
  type Language,
} from './lib/tracking';
import {TRANSLATIONS} from './i18n/translations';
import {TopBar} from './components/TopBar';
import {
  AromaSection,
  BenefitsSection,
  FaqSection,
  FinalConversionAndFooter,
  HeroSection,
  MobileStickyBar,
  PassportSection,
  ReviewsSection,
  UsageSection,
} from './components/LandingSections';

export default function App() {
  const [lang, setLang] = useState<Language>(() => getInitialLanguage());

  useEffect(() => {
    persistAttributionFromUrl();
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'kz' ? 'kk' : 'ru';
    document.title = TRANSLATIONS[lang].metaTitle;
  }, [lang]);

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
    persistLanguagePreference(nextLang);
  };

  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen bg-[#12080B] text-[#FAF6F0] flex flex-col">
      <TopBar lang={lang} onChangeLang={handleLanguageChange} t={t} />
      <main className="flex-1">
        <HeroSection lang={lang} t={t} />
        <AromaSection t={t} />
        <BenefitsSection t={t} />
        <UsageSection t={t} />
        <PassportSection t={t} />
        <ReviewsSection t={t} />
        <FaqSection t={t} />
        <FinalConversionAndFooter lang={lang} t={t} />
      </main>
      <MobileStickyBar lang={lang} t={t} />
    </div>
  );
}
