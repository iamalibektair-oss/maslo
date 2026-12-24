import {Globe} from 'lucide-react';
import type {Language} from '../lib/tracking';
import type {TranslationContent} from '../i18n/translations';
import {KaspiCtaButton} from './KaspiCtaButton';

interface TopBarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationContent;
}

export function TopBar({lang, onChangeLang, t}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#12080B]/92 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto flex h-14 md:h-16 max-w-6xl items-center justify-between gap-4 md:gap-8 px-4 sm:px-6">
        <a
          href="#top"
          className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[0.14em] text-[#FAF6F0] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
        >
          L&apos;UODAIS
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium tracking-[0.02em] text-[#DFD5CC]"
        >
          <a
            href="#aroma"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#FAF6F0] transition-colors duration-200 underline-offset-4 hover:underline"
          >
            {t.nav.aroma}
          </a>
          <a
            href="#benefits"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#FAF6F0] transition-colors duration-200 underline-offset-4 hover:underline"
          >
            {t.nav.benefits}
          </a>
          <a
            href="#usage"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#FAF6F0] transition-colors duration-200 underline-offset-4 hover:underline"
          >
            {t.nav.usage}
          </a>
          <a
            href="#reviews"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#FAF6F0] transition-colors duration-200 underline-offset-4 hover:underline"
          >
            {t.nav.reviews}
          </a>
          <a
            href="#faq"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#FAF6F0] transition-colors duration-200 underline-offset-4 hover:underline"
          >
            {t.nav.faq}
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={lang === 'kz' ? 'Тілді таңдау' : 'Выбор языка'}
            className="inline-flex h-10 min-h-[40px] items-center rounded-full bg-[#FAF6F0] p-1 text-[#1A0E12] shadow-sm border border-[#D0D5DC]"
          >
            <span className="flex items-center justify-center pl-2 pr-1.5 text-[#7A1328]" aria-hidden="true">
              <Globe className="w-4 h-4" strokeWidth={2} />
            </span>
            <button
              type="button"
              onClick={() => onChangeLang('kz')}
              aria-pressed={lang === 'kz'}
              className={`h-8 px-2.5 rounded-full text-xs font-bold tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#7A1328] ${
                lang === 'kz'
                  ? 'bg-[#7A1328] text-[#FAF6F0]'
                  : 'text-[#3B262C] hover:text-[#7A1328]'
              }`}
            >
              ҚАЗ
            </button>
            <span className="text-[#B8AAA4] text-xs px-0.5 select-none" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => onChangeLang('ru')}
              aria-pressed={lang === 'ru'}
              className={`h-8 px-2.5 rounded-full text-xs font-bold tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#7A1328] ${
                lang === 'ru'
                  ? 'bg-[#7A1328] text-[#FAF6F0]'
                  : 'text-[#3B262C] hover:text-[#7A1328]'
              }`}
            >
              РУС
            </button>
          </div>

          <div className="hidden md:block">
            <KaspiCtaButton lang={lang} label={t.nav.buyCta} compact />
          </div>
        </div>
      </div>
    </header>
  );
}
