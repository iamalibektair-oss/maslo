import {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {Check, ChevronDown, Instagram, ShieldCheck, ArrowUpRight} from 'lucide-react';
import type {TranslationContent} from '../i18n/translations';
import {
  buildKaspiCheckoutUrl,
  INSTAGRAM_URL,
  PRODUCT_PRICE,
  trackInitiateCheckout,
  type Language,
} from '../lib/tracking';
import {KaspiCtaButton} from './KaspiCtaButton';
import {ResilientImage} from './ResilientImage';

const HERO_BOTTLE_IMG = '/assets/aistudio/Professional_photoshoot_on_red_b__4f2829e6_a414768e.jpg';
const NOTES_COMPOSITION_IMG = '/assets/aistudio/Change_solid_color_background_06806481_c1337470.jpg';
const PASSPORT_BOTTLE_IMG = '/assets/aistudio/Cosmetic_bottle_in_studio_20edb17f_2K_b32270e4.jpg';
const HAIR_SILK_IMG = '/src/assets/images/hair_silk_shine_1796583384024.jpg';
const RITUAL_APPLICATION_IMG = '/assets/aistudio/Solid_color_background_3afcd768_d6cfe992.jpg';

interface SectionProps {
  lang: Language;
  t: TranslationContent;
}

export function HeroSection({lang, t}: SectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#12080B] text-[#FAF6F0] pt-8 pb-14 md:pt-14 md:pb-20 border-b border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-[360px] w-[360px] rounded-full bg-[#7A1328]/35 blur-[120px] ambient-ruby-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[280px] w-[280px] rounded-full bg-[#520B1B]/30 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium tracking-[0.03em] text-[#D8C9C3] mb-4 md:mb-5">
              <span className="text-[#FAF6F0]">{t.hero.kickerStore}</span>
              <span className="text-[#D0D5DC]/50" aria-hidden="true">
                ·
              </span>
              <span>{t.hero.kickerProduct}</span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[#FAF6F0] [text-wrap:balance] mb-5">
              {t.hero.headline}
            </h1>

            <p className="text-[15px] sm:text-base leading-[1.65] text-[#DFD5CC] max-w-[60ch] mb-7">
              {t.hero.subheadline}
            </p>

            <div className="rounded-2xl bg-[#1C0D12] border border-white/12 p-5 sm:p-6 max-w-xl">
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
                <span className="font-display text-[36px] sm:text-[42px] font-semibold leading-none tabular-nums text-[#FAF6F0]">
                  {t.hero.priceLabel}
                </span>
                <span className="text-[13px] font-medium text-[#D8C9C3] tabular-nums">
                  {t.hero.priceTerms}
                </span>
              </div>

              <KaspiCtaButton lang={lang} label={t.hero.cta} className="w-full" />

              <p className="mt-3.5 text-[13px] leading-[1.55] text-[#D2C3BD]">
                {t.hero.sellerNotice}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 flex flex-col overflow-hidden rounded-2xl border border-[#D0D5DC]/20 bg-[#1B0C11]">
              <div className="relative aspect-[4/3] sm:aspect-[1/1] lg:aspect-auto lg:flex-1 lg:min-h-[340px] w-full overflow-hidden bg-[#1D050A]">
                <ResilientImage
                  src={HERO_BOTTLE_IMG}
                  alt={t.hero.imageAlt}
                  loading="eager"
                  fallbackTitle={t.hero.bottleCaptionTitle}
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>

              <div className="border-t border-white/10 bg-[#1B0C11] px-5 py-3.5 text-center">
                <p className="font-display text-xl font-medium tracking-wide text-[#FAF6F0]">
                  {t.hero.bottleCaptionTitle}
                </p>
                <p className="mt-0.5 text-xs tracking-[0.02em] text-[#D8C9C3]">
                  {t.hero.bottleCaptionSub}
                </p>
              </div>

              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/12 bg-[#160A0E]">
                {t.hero.highlights.map((item) => (
                  <div key={item} className="px-2.5 py-3.5 text-center">
                    <span className="block text-[12px] sm:text-[13px] font-medium leading-snug text-[#FAF6F0]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AromaSection({t}: {t: TranslationContent}) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="aroma" className="bg-[#FAF6F0] text-[#1A0E12] py-16 md:py-24 border-b border-[#7A1328]/12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl mb-10 md:mb-14">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-[#7A1328] mb-2.5">
            {t.aroma.kicker}
          </p>
          <h2 className="font-display text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-[-0.01em] text-[#1A0E12] [text-wrap:balance] mb-4">
            {t.aroma.title}
          </h2>
          <p className="text-[15px] sm:text-base leading-[1.65] text-[#57454B]">
            {t.aroma.lead}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <motion.div
            initial={reduceMotion ? false : {opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-[#7A1328]/14 bg-[#F4F2E8] aspect-[3/4] w-full max-w-[460px] mx-auto lg:max-w-none">
              <ResilientImage
                src={NOTES_COMPOSITION_IMG}
                alt={t.aroma.imageAlt}
                fallbackTitle="L'UODAIS Classic · 80 ml"
                className="h-full w-full object-cover object-bottom"
              />
            </div>
          </motion.div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="divide-y divide-[#7A1328]/15 border-y border-[#7A1328]/15">
              {t.aroma.layers.map((item, idx) => (
                <motion.div
                  key={item.layer}
                  initial={reduceMotion ? false : {opacity: 0, y: 14}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.25}}
                  transition={{duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1]}}
                  className="py-5 sm:py-6"
                >
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <span className="text-xs font-semibold tracking-[0.06em] text-[#7A1328]">
                      {item.layer}
                    </span>
                    <span className="font-display text-sm tabular-nums text-[#6E5D57]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-[26px] font-semibold leading-snug text-[#1A0E12] mb-2">
                    {item.notes}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#57454B]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="rounded-xl bg-[#F2EAE0] border border-[#7A1328]/12 px-5 py-4">
              <p className="font-display text-lg sm:text-xl italic leading-[1.45] text-[#2B171D]">
                &ldquo;{t.aroma.ritualQuote}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BenefitsSection({t}: {t: TranslationContent}) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="benefits" className="bg-[#180B0F] text-[#FAF6F0] py-16 md:py-24 border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-10 md:mb-12">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[13px] font-semibold tracking-[0.08em] text-[#DFB8C0] mb-2.5">
              {t.benefits.kicker}
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-[-0.01em] text-[#FAF6F0] [text-wrap:balance] mb-4">
              {t.benefits.title}
            </h2>
            <p className="text-[15px] sm:text-base leading-[1.65] text-[#D8C9C3] max-w-[54ch]">
              {t.benefits.lead}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#231016] aspect-[4/3]">
              <ResilientImage
                src={HAIR_SILK_IMG}
                alt={t.benefits.imageAlt}
                fallbackTitle="L'UODAIS Silk Shine"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {t.benefits.items.map((benefit, idx) => (
            <motion.article
              key={benefit.index}
              initial={reduceMotion ? false : {opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1]}}
              className="rounded-2xl bg-[#221015] border border-white/12 p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="font-display text-2xl font-semibold tabular-nums text-[#DFB8C0] mb-3">
                {benefit.index}
              </div>
              <h3 className="font-display text-2xl font-semibold leading-snug text-[#FAF6F0] mb-2.5">
                {benefit.title}
              </h3>
              <p className="text-[15px] leading-[1.62] text-[#D8C9C3]">
                {benefit.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function UsageSection({t}: {t: TranslationContent}) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="usage" className="bg-[#F4EDE4] text-[#1A0E12] py-16 md:py-24 border-b border-[#7A1328]/12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl mb-10 md:mb-14">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-[#7A1328] mb-2.5">
            {t.usage.kicker}
          </p>
          <h2 className="font-display text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-[-0.01em] text-[#1A0E12] [text-wrap:balance] mb-4">
            {t.usage.title}
          </h2>
          <p className="text-[15px] sm:text-base leading-[1.65] text-[#57454B]">
            {t.usage.lead}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="overflow-hidden rounded-2xl border border-[#7A1328]/14 bg-[#E9DEC9] aspect-[4/3] lg:flex-1">
              <ResilientImage
                src={RITUAL_APPLICATION_IMG}
                alt={t.usage.imageAlt}
                fallbackTitle="1–2 Drops Ritual"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="rounded-xl bg-[#FAF6F0] border border-[#7A1328]/12 p-4 sm:p-5">
              <p className="text-[14px] leading-[1.55] font-medium text-[#2B171D]">
                {t.usage.dosageNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-4 sm:gap-5">
            {t.usage.steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={reduceMotion ? false : {opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.25}}
                transition={{duration: 0.35, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1]}}
                className="rounded-2xl bg-[#FAF6F0] border border-[#7A1328]/14 p-5 sm:p-6"
              >
                <div className="flex items-center gap-3 text-[13px] font-semibold text-[#7A1328] mb-2">
                  <span className="font-display text-lg tabular-nums">{step.number}</span>
                  <span aria-hidden="true" className="text-[#7A1328]/40">
                    ·
                  </span>
                  <span>{step.subtitle}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#1A0E12] mb-2">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#57454B]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PassportSection({t}: {t: TranslationContent}) {
  return (
    <section className="bg-[#FAF6F0] text-[#1A0E12] py-16 md:py-24 border-b border-[#7A1328]/12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-[0.08em] text-[#7A1328] mb-2.5">
              {t.passport.kicker}
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-[-0.01em] text-[#1A0E12] [text-wrap:balance] mb-4">
              {t.passport.title}
            </h2>
            <p className="text-[15px] sm:text-base leading-[1.65] text-[#57454B] mb-7">
              {t.passport.lead}
            </p>

            <div className="rounded-2xl bg-[#180B0F] text-[#FAF6F0] p-5 sm:p-6 border border-[#7A1328]/30 flex items-center gap-4 sm:gap-5">
              <div className="w-24 sm:w-28 aspect-[9/16] shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#5E231C]">
                <ResilientImage
                  src={PASSPORT_BOTTLE_IMG}
                  alt={t.hero.imageAlt}
                  fallbackTitle="L'UODAIS 80 ml"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[#DFB8C0] mb-2">
                  <ShieldCheck className="w-4.5 h-4.5 shrink-0" strokeWidth={1.75} />
                  <h3 className="font-display text-xl font-semibold leading-snug text-[#FAF6F0]">
                    {t.passport.sellerSpotlightTitle}
                  </h3>
                </div>
                <p className="text-[13.5px] sm:text-[14px] leading-[1.6] text-[#D8C9C3]">
                  {t.passport.sellerSpotlightBody}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <dl className="rounded-2xl bg-[#F4EDE4] border border-[#7A1328]/14 divide-y divide-[#7A1328]/12">
              {t.passport.rows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 px-5 py-4 sm:px-6 sm:py-4.5"
                >
                  <dt className="sm:col-span-4 text-[13px] font-semibold text-[#6E5D57]">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-8 text-[15px] font-medium text-[#1A0E12] tabular-nums">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection({t}: {t: TranslationContent}) {
  return (
    <section id="reviews" className="bg-[#12080B] text-[#FAF6F0] py-16 md:py-24 border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl mb-10 md:mb-14">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-[#DFB8C0] mb-2.5">
            {t.reviews.kicker}
          </p>
          <h2 className="font-display text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-[-0.01em] text-[#FAF6F0] [text-wrap:balance] mb-4">
            {t.reviews.title}
          </h2>
          <p className="text-[15px] sm:text-base leading-[1.65] text-[#D8C9C3]">
            {t.reviews.lead}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {t.reviews.items.map((review) => (
            <article
              key={`${review.name}-${review.city}`}
              className="flex flex-col justify-between rounded-2xl bg-[#1C0D12] border border-white/12 p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#D8C9C3] mb-4">
                  <span className="font-semibold text-[#FAF6F0]">{review.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>{review.city}</span>
                  <span aria-hidden="true">·</span>
                  <span>{review.hairType}</span>
                </div>
                <p className="text-[15px] leading-[1.65] text-[#EDE5DE] mb-5">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs text-[#DFB8C0]">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                  {t.reviews.verifiedLabel}
                </span>
                <span className="text-[#C7B6B0]">{review.detail}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection({t}: {t: TranslationContent}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#FAF6F0] text-[#1A0E12] py-16 md:py-24 border-b border-[#7A1328]/12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-10 md:mb-12">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-[#7A1328] mb-2.5">
            {t.faq.kicker}
          </p>
          <h2 className="font-display text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-[-0.01em] text-[#1A0E12] [text-wrap:balance] mb-4">
            {t.faq.title}
          </h2>
          <p className="text-[15px] sm:text-base leading-[1.65] text-[#57454B]">
            {t.faq.lead}
          </p>
        </div>

        <div className="divide-y divide-[#7A1328]/15 border-y border-[#7A1328]/15">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1328]"
                >
                  <span className="font-display text-xl sm:text-[22px] font-semibold leading-snug text-[#1A0E12]">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#7A1328]/20 text-[#7A1328] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-[#7A1328] text-[#FAF6F0]' : 'bg-[#F4EDE4]'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="w-4 h-4" strokeWidth={2} />
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-6 pr-8 text-[15px] leading-[1.65] text-[#57454B]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinalConversionAndFooter({lang, t}: SectionProps) {
  const kaspiUrl = buildKaspiCheckoutUrl(lang);

  return (
    <>
      <section className="relative overflow-hidden bg-[#180B0F] text-[#FAF6F0] py-16 md:py-24 border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[520px] rounded-full bg-[#7A1328]/30 blur-[130px]"
        />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-[#DFB8C0] mb-3">
            {t.finalCta.kicker}
          </p>
          <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.015em] text-[#FAF6F0] [text-wrap:balance] mb-4">
            {t.finalCta.title}
          </h2>
          <p className="text-[15px] sm:text-base leading-[1.65] text-[#D8C9C3] max-w-xl mx-auto mb-8">
            {t.finalCta.subtitle}
          </p>

          <div className="mx-auto max-w-md rounded-2xl bg-[#12080B]/90 border border-white/14 p-6 sm:p-7">
            <div className="font-display text-[40px] font-semibold leading-none tabular-nums text-[#FAF6F0] mb-2">
              {PRODUCT_PRICE}
            </div>
            <p className="text-[13px] text-[#D8C9C3] mb-5 tabular-nums">
              {t.finalCta.priceTerms}
            </p>

            <KaspiCtaButton lang={lang} label={t.finalCta.cta} className="w-full" />

            <p className="mt-4 text-[13px] leading-[1.55] text-[#D2C3BD]">
              {t.finalCta.sellerReminderPrefix}
              <strong className="font-semibold text-[#FAF6F0]">
                {t.finalCta.sellerReminderStrong}
              </strong>
              {t.finalCta.sellerReminderSuffix}
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#12080B] text-[#C7B6B0] pt-10 pb-24 md:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <p className="font-display text-2xl font-semibold tracking-[0.12em] text-[#FAF6F0]">
                L&apos;UODAIS
              </p>
              <p className="mt-1 text-[13px] text-[#D2C3BD]">{t.footer.storeTitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-[14px] font-medium">
              <a
                href={kaspiUrl}
                target="_blank"
                rel="noopener"
                onClick={trackInitiateCheckout}
                className="inline-flex items-center gap-1.5 text-[#FAF6F0] hover:text-[#DFB8C0] transition-colors whitespace-nowrap"
              >
                <span>{t.footer.kaspiLinkLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 text-[#FAF6F0] hover:text-[#DFB8C0] transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4" />
                <span>{t.footer.instagramLabel}</span>
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col gap-2 text-xs leading-relaxed text-[#9E8B85]">
            <p>{t.footer.disclaimer}</p>
            <p>{t.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export function MobileStickyBar({lang, t}: SectionProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden bg-[#12080B]/95 backdrop-blur-md border-t border-white/14 px-4 h-[60px] flex items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="font-display text-xl font-semibold leading-tight tabular-nums text-[#FAF6F0]">
          {PRODUCT_PRICE}
        </div>
        <div className="text-[11px] font-medium text-[#D8C9C3] truncate">
          {t.stickyBar.storeCaption}
        </div>
      </div>

      <KaspiCtaButton lang={lang} label={t.stickyBar.cta} compact />
    </div>
  );
}
