import { useEffect, useRef, useState } from 'react';
import { buildWhatsAppUrl } from '../config/site';
import { HERO_CONTENT, SITE_TEXT } from '../data/content';
import { ArrowDownIcon, WhatsAppIcon } from './Icons';

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 460 360"
      role="img"
      aria-label={HERO_CONTENT.illustrationAriaLabel}
      className="h-auto w-full max-w-[460px]"
    >
      {/* Soft backdrop shapes */}
      <rect x="28" y="24" width="404" height="312" rx="28" className="fill-surface" />

      {/* Subtle architectural grid lines */}
      <line x1="72" y1="64" x2="388" y2="64" className="stroke-primary/15" strokeWidth="1" />
      <line x1="72" y1="140" x2="388" y2="140" className="stroke-primary/15" strokeWidth="1" />
      <line x1="72" y1="216" x2="388" y2="216" className="stroke-primary/15" strokeWidth="1" />
      <line x1="72" y1="292" x2="388" y2="292" className="stroke-primary/15" strokeWidth="1" />

      {/* Tall primary arch */}
      <path
        d="M84 292V168a68 68 0 0 1 136 0v124H84z"
        className="fill-primary"
      />

      {/* Inner cutout arc inside arch */}
      <path
        d="M118 292v-72a34 34 0 0 1 68 0v72h-68z"
        className="fill-background"
      />

      {/* Accent sun circle */}
      <circle cx="298" cy="128" r="56" className="fill-accent" />

      {/* Quarter circle accent echo */}
      <path
        d="M242 292a110 110 0 0 1 110-110v110H242z"
        className="fill-primary/20"
      />

      {/* Stepped blocks representing steady growth */}
      <rect x="256" y="232" width="38" height="60" rx="8" className="fill-background" />
      <rect x="304" y="198" width="38" height="94" rx="8" className="fill-primary" />
      <rect x="352" y="164" width="38" height="128" rx="8" className="fill-accent" />

      {/* Small floating geometric accents */}
      <circle cx="96" cy="84" r="10" className="fill-accent" />
      <rect x="190" y="72" width="36" height="12" rx="6" className="fill-primary/30" />
      <circle cx="378" cy="96" r="6" className="fill-primary" />
      <circle cx="358" cy="96" r="6" className="fill-primary/30" />
      <rect x="132" y="236" width="40" height="8" rx="4" className="fill-primary/40" />
      <rect x="132" y="252" width="26" height="8" rx="4" className="fill-accent" />

      {/* Clean horizontal baseline */}
      <rect x="64" y="292" width="332" height="6" rx="3" className="fill-primary" />
    </svg>
  );
}

export function HeroSection() {
  const waUrl = buildWhatsAppUrl();
  const [imageFailed, setImageFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const hasPhoto = Boolean(HERO_CONTENT.image) && !imageFailed;

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setImageFailed(true);
    }
  }, []);

  return (
    <section
      id="beranda"
      className="scroll-mt-[72px] bg-background py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-sm font-semibold tracking-wide text-text-muted">
              {HERO_CONTENT.eyebrow}
            </p>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-primary sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              {HERO_CONTENT.headline}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
              {HERO_CONTENT.intro}
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={SITE_TEXT.whatsappAriaLabel}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent shadow-soft transition-all hover:-translate-y-0.5 hover:brightness-95 sm:text-base"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>{HERO_CONTENT.primaryCta}</span>
              </a>

              <a
                href="#program"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/25 bg-surface px-6 py-3.5 text-sm font-semibold text-primary transition-all hover:-translate-y-0.5 hover:border-primary/50 sm:text-base"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ArrowDownIcon className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            {hasPhoto ? (
              <div className="w-full max-w-[520px] overflow-hidden rounded-[12px] border border-primary/10 bg-surface shadow-soft">
                <img
                  ref={imgRef}
                  src={HERO_CONTENT.image}
                  alt={HERO_CONTENT.imageAlt}
                  width={1280}
                  height={800}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            ) : (
              <HeroIllustration />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
