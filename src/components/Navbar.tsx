import { useState } from 'react';
import { buildWhatsAppUrl } from '../config/site';
import { NAV_LINKS, SITE_TEXT } from '../data/content';
import { BrandMonogram, CloseIcon, MenuIcon, WhatsAppIcon } from './Icons';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const waUrl = buildWhatsAppUrl();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-surface bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#beranda"
          onClick={closeMenu}
          aria-label={SITE_TEXT.homeAriaLabel}
          className="flex shrink-0 items-center gap-2.5 rounded-lg py-1 transition-opacity hover:opacity-90"
        >
          <BrandMonogram className="h-9 w-9 shrink-0" />
          <span
            className="text-base font-extrabold tracking-tight text-primary sm:text-lg"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {SITE_TEXT.schoolName}
          </span>
        </a>

        <nav
          aria-label={SITE_TEXT.navAriaLabel}
          className="hidden items-center gap-6 md:flex"
        >
          <ul className="flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="rounded-md px-1 py-1 text-sm font-medium text-text transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={SITE_TEXT.whatsappAriaLabel}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent shadow-soft transition-all hover:-translate-y-0.5 hover:brightness-95"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{SITE_TEXT.whatsappCta}</span>
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={
            menuOpen ? SITE_TEXT.closeMenuAriaLabel : SITE_TEXT.openMenuAriaLabel
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-surface bg-background text-primary transition-colors hover:bg-surface md:hidden"
        >
          {menuOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label={SITE_TEXT.navAriaLabel}
          className="border-t border-surface bg-background px-4 pb-5 pt-3 shadow-soft md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={closeMenu}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-text transition-colors hover:bg-surface hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-surface pt-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              aria-label={SITE_TEXT.whatsappAriaLabel}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent shadow-soft transition-all hover:brightness-95"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{SITE_TEXT.whatsappCta}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
