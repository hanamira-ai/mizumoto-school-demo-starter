import { NAV_LINKS, SITE_TEXT } from '../data/content';

export function Footer() {
  return (
    <footer className="w-full bg-primary text-on-primary">
      <div className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6 md:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-1.5">
            <p
              className="text-lg font-extrabold tracking-tight text-on-primary"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {SITE_TEXT.schoolName}
            </p>
            <p className="text-sm text-on-primary/85">{SITE_TEXT.city}</p>
          </div>

          <nav aria-label={SITE_TEXT.footerNavAriaLabel}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="rounded-md text-sm font-medium text-on-primary/90 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-on-primary/20 pt-6">
          <p className="text-xs leading-relaxed text-on-primary/85 sm:text-sm">
            {SITE_TEXT.footerDisclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
