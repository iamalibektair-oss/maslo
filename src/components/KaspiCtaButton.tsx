import {ArrowUpRight} from 'lucide-react';
import {buildKaspiCheckoutUrl, trackInitiateCheckout, type Language} from '../lib/tracking';

interface KaspiCtaButtonProps {
  lang: Language;
  label: string;
  className?: string;
  compact?: boolean;
}

export function KaspiCtaButton({lang, label, className = '', compact = false}: KaspiCtaButtonProps) {
  const href = buildKaspiCheckoutUrl(lang);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      onClick={trackInitiateCheckout}
      className={`ruby-bottle-gradient inline-flex items-center justify-center gap-2 text-[#FAF6F0] font-semibold tracking-[0.01em] whitespace-nowrap shrink-0 transition-all duration-200 hover:brightness-110 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] shadow-[0_12px_32px_-8px_rgba(122,19,40,0.65)] border border-[#E5C6CC]/25 ${
        compact ? 'min-h-[42px] px-4 py-2 text-sm rounded-lg' : 'min-h-[48px] px-7 py-3.5 text-[15px] rounded-xl'
      } ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight className={compact ? 'w-4 h-4 shrink-0' : 'w-4.5 h-4.5 shrink-0'} strokeWidth={2} />
    </a>
  );
}
