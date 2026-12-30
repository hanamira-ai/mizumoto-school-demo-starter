import { buildWhatsAppUrl } from '../config/site';
import { SITE_TEXT } from '../data/content';
import { WhatsAppIcon } from './Icons';

export function FloatingWhatsApp() {
  const waUrl = buildWhatsAppUrl();

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-30 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={SITE_TEXT.whatsappAriaLabel}
        className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-on-accent shadow-soft transition-transform hover:-translate-y-0.5 hover:brightness-95 sm:px-5"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="whitespace-nowrap">WhatsApp</span>
      </a>
      <p className="pointer-events-auto max-w-[230px] rounded-xl border border-surface bg-background/95 px-2.5 py-1.5 text-right text-[11px] leading-snug text-text-muted shadow-soft backdrop-blur-sm">
        {SITE_TEXT.demoWaNote}
      </p>
    </div>
  );
}
