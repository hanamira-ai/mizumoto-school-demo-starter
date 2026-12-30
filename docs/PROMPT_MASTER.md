# PROMPT MASTER: SMA Nusa Cendekia demo sites (by Mizumoto Creative Studio)

## 1. Role
Act as a senior front-end developer and UI designer. Build demo websites for a fictional school with React + Vite + Tailwind CSS. Keep the code clean, easy to maintain, and not over-engineered. All visible text is Indonesian. Code, comments, and identifiers are English.

## 2. Identity and purpose
| Item | Value |
|---|---|
| School name | SMA Nusa Cendekia (fictional private senior high school) |
| City | Pekalongan, Jawa Tengah |
| Tagline | Berpikir Jernih, Berkarya Nyata |
| Author | Mizumoto Creative Studio (web design service) |
| Purpose | Three demo sites (Starter, Bisnis, Profesional) that show prospective school clients what each package delivers. Same school, same content base. Only the scope and the color theme differ. |
| Visitors simulated | Prospective parents; the buyer is the school principal or foundation board |
| Tone | Warm, clear, polite Indonesian. Short sentences. Use "kami" and "Anda". |

Hard content rules: never claim accreditation, awards, rankings, partnerships, or testimonials. Never use photos of real people. Never use a real school name. Footer must always say the school is fictional.

## 3. Design system
Three themes, one per package. Colors exist ONLY as CSS variables, switched by a data-theme attribute on the root element. Components use the token names, never raw hex values.

| Token | starter | bisnis | pro | Use |
|---|---|---|---|---|
| primary | #1F5E4B | #14325C | #7A1F2B | headings, navbar, main surfaces |
| accent | #E3B23C | #C9972B | #2F7F79 | buttons, highlights, icons |
| on-accent | #1C2B25 | #1B2433 | #FFFFFF | text on accent buttons |
| background | #F6F9F6 | #F7F8FB | #FBF7F3 | page background |
| surface | #E2EFE8 | #E6ECF5 | #F3E7DD | cards, alternate sections |
| text | #1C2B25 | #1B2433 | #2A1A1D | body text |
| text-muted | #586B62 | #5B6577 | #6E5C5F | secondary text |
| on-primary | #FFFFFF | #FFFFFF | #FFFFFF | text on primary surfaces |

Rule: teal in the pro theme is for buttons and icons only, never for small text on the background (contrast too low).

Typography: headings Plus Jakarta Sans (700, 800); body Inter (400, 500, 600). Load from Google Fonts with display=swap, only these weights.
Components: card radius 12px; buttons fully rounded (pill); soft shadow (low opacity, large blur); section padding py-16 on mobile, py-24 on desktop; max content width 1120px. States: hover (slight darken or lift), focus-visible (2px accent ring with offset), disabled (50% opacity, no pointer), form error (red text and border, plus an icon, not color alone).

## 4. Tech stack and code conventions
- React + Vite + Tailwind CSS. Use the TypeScript setup the template already provides.
- No new dependencies unless a stage explicitly allows it. No icon library: use small inline SVG components.
- Folders: src/config (site settings), src/data (all text and lists), src/components (one component per section), src/themes (CSS variables).
- src/config/site.ts holds: ACTIVE_PACKAGE ('starter' | 'bisnis' | 'pro'), SHOW_DEMO_RIBBON (boolean), WHATSAPP_NUMBER '6285640066619', DEFAULT_WA_MESSAGE, and a PACKAGE_INFO map with the ribbon label and price per package: starter "Contoh Paket Starter" / "Harga Perintis Rp 700.000"; bisnis "Contoh Paket Bisnis" / "Harga Perintis Rp 1.500.000"; pro "Contoh Paket Profesional" / "Harga Perintis Rp 2.500.000".
- Changing ACTIVE_PACKAGE must change the whole color theme and the ribbon with no other edit.
- All text and lists live in src/data/content.ts. Changing text must never require editing a component.

## 5. Package scope (build only what the active stage asks)
| Feature | Starter | Bisnis | Profesional |
|---|---|---|---|
| Size | 1 page, max 6 sections | 6 to 8 pages | 10 to 12 pages plus blog |
| WhatsApp button and contact form | yes | yes | yes |
| Responsive | yes | yes | yes |
| Google Maps | no | yes | yes |
| Photo gallery | no | yes | yes |
| Basic SEO (meta, sitemap, structured data) | no | yes | yes |
| Blog / news | no | no | yes |

Navbar, footer, floating WhatsApp button, and the demo ribbon do not count as sections.

## 6. Starter structure (one page, six sections)
| # | Section (anchor id) | Content | Behavior |
|---|---|---|---|
| 1 | Hero (beranda) | Headline, short intro, primary button "Hubungi via WhatsApp", secondary button "Lihat Program" | One hero photo from src/data/content.ts, with the SVG illustration as fallback when the photo is missing |
| 2 | Tentang (tentang) | Short profile, vision, three key numbers | Numbers appear in a row on desktop, stacked on mobile |
| 3 | Program (program) | Three program cards | Cards lift slightly on hover |
| 4 | Fasilitas (fasilitas) | Six facilities with inline SVG icons and one line each | Text only, no photos |
| 5 | Pendaftaran (pendaftaran) | Four-step registration flow | Numbered steps; vertical on mobile |
| 6 | Kontak (kontak) | Contact form, WhatsApp button, address text, service hours | No map. Address is text only |

Navbar is sticky with anchor links to sections 2 to 6 and a WhatsApp button; on mobile it collapses into a simple menu. Smooth scrolling must respect the sticky navbar height and the user's reduced-motion setting.

## 7. Conversion flow
1. Every WhatsApp button opens https://wa.me/6285640066619?text=<encoded message> using encodeURIComponent.
2. Contact form fields: nama, nomor WhatsApp, pesan. All required. Validate on submit, show clear Indonesian error messages under each field.
3. On valid submit, build one message: "Halo, saya [nama] (WA: [nomor]). [pesan] (dikirim dari contoh website SMA Nusa Cendekia, Paket [paket])." Open it via the wa.me link in a new tab. Never show a fake "sent" confirmation.
4. If the tab does not open, show the phone number with a "Salin nomor" button.
5. Near the form and the floating button, show small text: "Demo: tombol ini tersambung ke WhatsApp Mizumoto Creative Studio."

## 8. Performance and quality
- No large images. Lazy-load anything below the fold. Limit fonts to the two families above.
- Responsive at 360px, 768px, and 1280px widths with no horizontal scroll.
- Basic accessibility: contrast from the tokens, semantic headings in order, labels on all fields, visible focus, aria-label on icon-only buttons, respect prefers-reduced-motion.
- No errors or warnings in the browser console during normal use.

## 9. Limits
- Do not add dependencies, routing, analytics, or backend code.
- Do not change parts that the current stage does not mention.
- Do not put secrets or API keys in the code.
- Do not build features of other packages unless the stage says so.
- If these rules change, update this file too.
