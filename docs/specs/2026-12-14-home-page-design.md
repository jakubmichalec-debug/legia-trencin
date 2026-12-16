# LEGIA a.s.: new website, phase 1 (home page): design

*Date: 14 Dec 2026. Status: builder-checked; awaiting owner approval and the answer to §9 Q1.*
*Replaces `docs/home-page-plan.md`. Background research: `legia-analysis.md`.*

---

## 1. Intent and why

LEGIA a.s. is a family-owned IT company in Trenčín (since 1991). Its current site (legia.sk, built on the ARSYLINE CMS) is outdated:
- stale content: 2019 eKasa text, Windows 7 in the PIS spec, OHSAS 18001
- almost no imagery
- no clear call to action
- no proof on the home page

The nearest regional competitor, [Pronetis (Nitra)](https://pronetis.eu/), has just relaunched with a modern site.

**The new site has to bring in more enquiries.** Above all it has to sell LEGIA's **own information system PIS**, the product no local competitor has. It also has to keep catching the more frequent visitors: people looking for IT repair, eKasa cash registers, networks and cameras.

The site is built **page by page, in order. This document covers phase 1: the home page**, plus the shared parts every later page reuses (layout, header, footer, design tokens, animation system, content files).

## 2. Goals, non-goals, anti-goals

**Goals**
- A visitor understands within 5 seconds *what* LEGIA does, *where*, and *how to contact it*.
- PIS gets top billing after the hero, with a "Požiadať o ukážku" (request a demo) action.
- Every visitor intent (repair, eKasa, opening a shop, networks, cameras, printers or rental) has a clear path to its service page or to the contact form.
- A modern, distinctive look with smooth, tasteful animation. It must not look like Pronetis.
- Fast: LCP < 2.5 s, CLS < 0.1, INP < 200 ms on mid-range mobile over 4G. Lighthouse ≥ 95 for Performance, Accessibility, Best Practices and SEO.
- Accessibility to WCAG 2.2 AA.
- Easy for the owner's family member (a developer) to edit: content in plain data files, separate from layout.

**Non-goals (phase 1)**
- Full service pages, O nás, Kontakt and legal pages. Later phases; phase 1 only creates stubs (§6.4).
- Client login / "Registrovaný klient", accounts, e-shop, any database.
- English or any other language (Slovak only; the structure must allow adding one later).
- Hosting, deployment, DNS and redirects from old URLs. These are needed before launch but are a later phase.
- Analytics. A later decision; if added, it must be cookieless.

**Anti-goals (these would make it a failure even if it "works")**
- Any invented proof: made-up client counts, response times, reviews, testimonials, partner statuses or certificates.
- Images taken from the internet without a licence that allows commercial use.
- Animation that hides content until JavaScript runs, delays the hero headline, shifts layout, or ignores `prefers-reduced-motion`.
- A look that copies the competitor (dark navy + amber, Manrope).
- Third-party requests that need a cookie banner (Google Fonts CDN, a Google Maps iframe on page load, tracking pixels).

## 3. Constraints

| Constraint | Detail |
|---|---|
| Language | Slovak only. All UI text in Slovak, `lang="sk"`. Fonts must include **latin-ext** (č, ď, ľ, ĺ, ň, ŕ, š, ť, ž, ä, ô) |
| Brand | Keep the current logo: `https://www.legia.sk/img/logo.svg` (to be copied into the project). Brand colours from the current site: red `#E61D25`, blue `#0085C9`, charcoal `#25282A` |
| Colour contrast | Red `#E61D25` on white ≈ 4.6:1, fine for text and for white text on red buttons. Blue `#0085C9` on white ≈ 4.0:1, so use it only for large text (≥ 24 px, or 19 px bold), icons and decoration, or darken it for body text |
| Proof | Only these facts may be used (all from the current site): founded 1991 as s.r.o.; a.s. since 1994; ISO 9001 / 14001 certificate (March 2019, see §9, Q1); Bisnode/Hospodárske noviny trust rating "A" (Feb 2020); registered service organisation for cash registers with the tax office; warranty on every repair; service of all brands at the service centre, on site or remotely; the 16 reference clients (§6.3) |
| Contact data (NAP) | LEGIA a.s., Bratislavská 9, 911 05 Trenčín · +421 (32) 65 21 285 · legia@legia.sk · IČO 34101985 · DIČ SK2020385521 · **Po–Pia 7:30–16:00** · Facebook: https://www.facebook.com/Legia-as-1651704635112235/ |
| Images | Allowed: LEGIA's own assets, and stock from **Unsplash or Pexels** (free commercial use). Every stock image is downloaded, self-hosted, optimised, and listed in `CREDITS.md` (URL, author, licence). No real team photos exist yet; the layout must allow swapping stock for real photos later |
| Personal data | The site stores nothing. The contact form posts to an external form service (§6.6). No login |
| Editing | The editor is a developer comfortable with code, so content lives in typed data files; no CMS |
| Browsers | Current Chrome, Edge, Firefox and Safari (incl. iOS). Newer CSS features (scroll-driven animations, cross-document view transitions) only as progressive enhancement |

## 4. Approaches considered

| | Approach | Trade-off |
|---|---|---|
| **A, chosen** | **Astro static site**, components plus content data files, plain CSS and small vanilla-JS animation scripts | Static HTML that loads very fast, hosts anywhere, and has no duplicated header or footer. Needs Node.js and a build step |
| B | Plain HTML/CSS/JS | No tooling, but the header and footer are copied into ~12 pages, which drift apart and are painful to edit |
| C | WordPress / Webflow | Browser editing, but slower, needs plugins and updates (WP) or a monthly fee (Webflow), and custom animation is harder to keep fast |

**The owner picked A** because they edit the site themselves and want speed and custom animation.

## 5. Visual direction (builder fills in the details)

- **Mood:** clean, precise, trustworthy, with a local engineering firm feel. Mostly **light** (white and very light grey backgrounds), with **charcoal `#25282A` sections** for contrast moments (PIS feature, final CTA, footer). **Red is the action colour** (primary buttons, key accents, underline hovers). Blue is the secondary accent, used sparingly.
- **Typography:** at most 2 self-hosted variable font families (via `@fontsource-variable/*`) with latin-ext. A characterful geometric or grotesk display face for headings and a highly readable sans for body. **Not** Manrope (competitor) and **not** Open Sans (old site). The exact choice is left to the builder.
- **Icons:** one consistent open-licence line-icon set (e.g. Lucide, ISC licence), inlined as SVG.
- **Imagery:** stock photos of real-looking IT work (technician at a workstation, network rack, cabling, POS terminal in a shop, office printer, CCTV camera). Avoid visible third-party brand logos and obviously American or staged settings. Apply one consistent treatment, e.g. a subtle brand-tinted overlay or duotone, so mixed stock looks like one set.
- **Layout:** generous whitespace, a 12-column grid, max content width ~1200 px, section rhythm alternating light and dark.

## 6. Home page specification

### 6.1 Section order

```
topbar        ☎ +421 32 652 12 85 · legia@legia.sk · Po–Pia 7:30–16:00      (desktop only)
header        [logo]  Informačný systém PIS · Služby ▾ · Prenájom · O nás · Kontakt
              [☎ phone]  [Nezáväzná ponuka]                                  (sticky)
1 HERO        H1 + sub + [Nezáväzná ponuka] [☎ Zavolať] + 3 trust ticks + image
2 PROOF BAR   35+ rokov · ISO 9001 & 14001 · Reg. servisná org. pre pokladnice · Hodnotenie „A“
              + reference client names strip
3 PIS ★       full-width charcoal section, modules, [Požiadať o ukážku]
4 PACKAGES    Firma | Prevádzka
5 SERVICES    7 cards → service pages, + "Ďalšie služby" line
6 QUICK PATHS "Čo potrebujete?" 4 intent links
7 WHY LEGIA   4 points + [Nezáväzná ponuka]
8 HOW IT WORKS 3 steps
9 SPOTLIGHTS  eKasa (new law) | Prenájom
10 REFERENCES  16 client names, grouped
11 TECHNOLOGIES we work with + certificates
12 CONTACT     form | NAP + hours + map facade
footer        NAP · IČO/DIČ · services · Cenník (PDF) · Ochrana osobných údajov · VOP · Facebook
mobile        sticky bottom bar  [☎ Volať] [✉ Napísať]
```

**Calls to action, one system:**
- The primary CTA is **"Nezáväzná ponuka"**. It scrolls to `#kontakt` on the home page and goes to `/kontakt` on other pages.
- The secondary CTA is **click-to-call** (`tel:+421326521285`).
- The PIS CTA "Požiadať o ukážku" goes to `#kontakt` and **pre-selects "Informačný systém PIS"** in the form's service field (via a `?sluzba=pis` query or a data attribute).
- Service-specific CTAs pre-select their service the same way.
- The CTA appears in the header, hero, PIS, packages, Why LEGIA, spotlights and contact sections. Never more than about 2 screen heights without one.

### 6.2 Section content (Slovak copy direction; the builder writes final copy within these facts)

1. **Hero**
   - H1, something like: "Kompletné IT pre firmy v Trenčíne – vrátane vlastného informačného systému."
   - Sub: "Od roku 1991 dodávame informačný systém PIS, servis výpočtovej techniky, pokladnice eKasa, siete a kamerové systémy."
   - Trust ticks: "ISO 9001 a 14001" · "Registrovaná servisná organizácia" · "Servis u vás aj na diaľku".
   - One stock image on the right (desktop) or below (mobile). The hero image is the LCP element: eager-loaded, `fetchpriority="high"`, correct sizes.
2. **Proof bar**
   - 4 facts: "35+ rokov" (computed from 1991 at build time), "ISO 9001 & 14001", "Registrovaná servisná organizácia pre pokladnice", "Hodnotenie dôveryhodnosti A (Bisnode 2020)".
   - Below it, a strip of reference client **names as styled text**. Do not use their logo files.
3. **PIS feature**
   - Heading like "Informačný systém PIS – vyvinutý v LEGII".
   - Copy uses only facts from the current PIS page: a comprehensive economic system for firms of all sizes, modular, open architecture, client-server, compliant with current legislation.
   - Module chips: Systém a nastavenia, Personalistika a mzdy, Účtovníctvo, Sklad, GDPR, plus the other modules the current page lists (the builder copies the full module list from https://www.legia.sk/sk/software/informacny-system-pis/a-97/).
   - **No OS/version claims and no "connects to eKasa" claim.**
   - Visual: an abstract module-diagram illustration made in SVG/CSS. **Not a fake screenshot.** Leave a slot to drop in a real screenshot later.
   - CTA "Požiadať o ukážku".
4. **Packages**: two cards.
   - **Firma:** PIS + servis výpočtovej techniky + tlačiarne v prenájme + mailové riešenie.
   - **Prevádzka:** pokladnica eKasa + vybavenie predajne + kamerový systém + sieť/Wi-Fi.
   - Each card: who it's for, what's inside, CTA "Chcem ponuku" (pre-selects the package).
   - **No prices.**
5. **Services**: 7 cards. Each card has an icon, a title, a one-line benefit and a link:
   - Informačný systém PIS → `/informacny-system-pis`
   - Servis výpočtovej techniky → `/servis`
   - eKasa a pokladničné systémy → `/ekasa`
   - Počítačové siete a Wi-Fi → `/siete`
   - Kamerové a zabezpečovacie systémy (incl. prístupové a dochádzkové) → `/zabezpecovacie-systemy`
   - Kancelárska technika a telefónne ústredne → `/kancelarska-technika`
   - Mailové riešenia (IceWarp, Microsoft Exchange, Kerio Connect) → `/mailove-riesenia`
   - Under the cards, one line "Ďalšie služby": ESET antivírus, účtovnícke programy, spotrebný materiál, potlač kariet, štítky a etikety, prenájom výpočtovej techniky.
6. **Quick paths, "Čo potrebujete?"**:
   - "Pokazil sa mi počítač / tlačiareň" → `/servis`
   - "Otváram prevádzku" → Prevádzka package / `#kontakt`
   - "Potrebujem pokladnicu eKasa" → `/ekasa`
   - "Hľadám informačný systém" → PIS section
7. **Why LEGIA**: 4 points, all backed by the current site:
   - Jeden partner pre celé IT
   - Servis všetkých značiek – u nás, u vás alebo na diaľku
   - Záruka na každý servisný zásah
   - Od 1991, certifikované ISO
   - Then the CTA.
8. **How it works**: 1 Kontaktujte nás → 2 Posúdime situáciu a pripravíme ponuku → 3 Zrealizujeme a postaráme sa o servis.
9. **Spotlights**
   - **eKasa:** "Nový zákon o evidencii tržieb platí od 1. 1. 2026. Neviete, či je vaša pokladnica v poriadku? Skontrolujeme ju." No further legal claims. CTA pre-selects eKasa.
   - **Prenájom:** multifunctional devices and servers on rental, **48-month term, service and consumables included, option to buy out at the end**, no large one-off outlay. CTA pre-selects Prenájom.
10. **References**: "Dôverujú nám". All 16 names in one alphabetical list, **not grouped** (the current site gives no categories, and a wrong group would be a visible mistake). Text only. RONA, a.s. stays on the list because it is on the current references page, even though it is also LEGIA's owner.
11. **Technologies and certificates**: "Technológie, s ktorými pracujeme": ESET, IceWarp, Microsoft Exchange, Kerio Connect, Elcom, Varos, Fiskal Pro (text or neutral monochrome marks; **do not call them "partners"**). Plus the ISO badge (`https://www.legia.sk/img/certifikace.png`). **No link to the certificate PDF for now:** both existing PDFs include the withdrawn OHSAS 18001. The link is added once a current certificate is supplied (see §9, Q1).
12. **Contact**
    - Form fields:
      - Meno*
      - Telefón alebo e-mail* (one field, validated as either)
      - Služba (select: PIS, Servis, eKasa, Siete, Kamerové systémy, Kancelárska technika, Mailové riešenia, Prenájom, Balík Firma, Balík Prevádzka, Iné)
      - Správa
      - Honeypot field
    - GDPR info text linking to the privacy policy (no pre-ticked boxes).
    - Response promise: **"Ozveme sa vám v pracovnom čase čo najskôr."** No hour commitment.
    - Right column: NAP, hours, click-to-call, mailto, and a **map facade**: a static image of the location with "Zobraziť mapu" (loads the Google Maps iframe only on click) and "Naplánovať trasu" (a link to Google Maps directions). The map image is generated from OpenStreetMap with attribution.

### 6.3 Reference clients (exact list)

Adient Slovakia · AGI · AK – JUDr. D. Birošová, s.r.o. · AS Trenčín · BRICOL, s.r.o. · Honeywell Safety Products Slovakia s.r.o. · HS-Tec, s.r.o. · Johnson Controls International, s.r.o. · Mesto Bánovce nad Bebravou · Mesto Trenčín · MG RINK, s.r.o. · MSM Martin, s.r.o. · Pellenc, s.r.o. · RONA, a.s. · ŠHK 37 Piešťany, s.r.o. · Yanfeng Automotive Interiors

### 6.4 Shared layout and stub pages
- Header, footer, mobile bottom bar, `<head>` SEO component and design tokens are shared components. Every later page reuses them.
- **Stub pages** exist for every route the home page links to: the 7 service routes, `/prenajom`, `/o-nas`, `/kontakt`, `/ochrana-osobnych-udajov`, `/vop`. Each stub shows the title, the one-line summary from the content data, and the contact CTA, so there are no 404s. They are filled in during later phases.
- **Cenník** links to the current PDF, valid from 1 Nov 2025 (copy `https://www.legia.sk/UserFiles/Image/1762329770Cenn-k.pdf` into `/public/cennik.pdf`).
- **VOP** links to the current PDF (`https://www.legia.sk/UserFiles/VOP_Legia_as.pdf`, copied into `/public`).
- **Ochrana osobných údajov:** the current privacy page covers **only** job applicants' CVs (from profesia.sk) and states "no recipients, no cross-border transfers". So it does not cover the contact form. The builder keeps that text as one section and **drafts a new section for sales enquiries**:
  - purpose: answering the enquiry and preparing an offer
  - legal basis: pre-contractual steps, GDPR Art. 6(1)(b)
  - data: name, phone/e-mail, message
  - retention: proposed 2 years unless a contract follows
  - recipient: the form service as processor
  - the data subject's rights and the contact for exercising them

  The section is clearly marked **"NÁVRH – na schválenie"** (draft, for approval). **Launch is blocked until the owner (or their lawyer) approves it.** The build is not blocked.

### 6.5 Content files (what the editor touches)
- `src/data/company.ts`: NAP, hours, IČO/DIČ, social links, founding year
- `src/data/services.ts`: slug, title, one-liner, icon, image, CTA pre-select key
- `src/data/packages.ts`, `src/data/references.ts`, `src/data/technologies.ts`, `src/data/proof.ts`
- Long-form page text (later phases) as Markdown in `src/content/`

### 6.6 Contact form handling
- A static site has no server, so the form posts to an external form service. **Prefer an EU-hosted service** so no data leaves the EU. If only a US service fits, it must offer a DPA and EU-US Data Privacy Framework coverage, and the privacy notice must name the transfer. The final pick happens in the hosting phase. In phase 1 the form is built against a **generic, configurable endpoint**: a standard `multipart/form-data` / JSON POST. Switching services is then just a config change. The endpoint and key come from env variables (`PUBLIC_FORM_ENDPOINT`, `PUBLIC_FORM_KEY`) and are **never hard-coded**.
- The owner creates the account and gets the key. Until then the form runs in a clearly marked "not configured" mode in dev.
- Behaviour:
  - Client-side validation with Slovak messages.
  - Progressive enhancement: a normal POST without JS, `fetch` with an inline success or error state with JS.
  - Spam protection with a honeypot field.
  - Success message: "Ďakujeme, ozveme sa vám čo najskôr."

### 6.7 SEO
- Unique `<title>` and meta description, Open Graph image, canonical `https://www.legia.sk/`.
- `LocalBusiness` JSON-LD: name, address, phone, email, `openingHours: "Mo-Fr 07:30-16:00"`, `foundingDate: 1991`, `sameAs` Facebook.
- `@astrojs/sitemap`, `robots.txt`, semantic headings (exactly one H1).

### 6.8 Privacy
- No cookies are set by default, so **no cookie banner is needed**: self-hosted fonts, no analytics, map loaded only on click (the click-to-load note tells the user that Google may set cookies).

## 7. Animation system

Principles: animate only `transform` and `opacity`, 150–400 ms, ease-out. Content is visible without JS. Respect `prefers-reduced-motion` (keep fades, drop movement). No scroll-jacking, no autoplay carousels, no parallax on mobile. At most one "wow" moment per screen.

| Where | Effect | Reduced motion |
|---|---|---|
| Hero on load | H1 visible immediately; sub, buttons and ticks stagger fade-up (60 ms steps, ~300 ms) | Fade only |
| Hero image | Scale 1.04 → 1 over ~1.2 s, desktop only | None |
| Header | After 80 px of scroll it shrinks, gains a backdrop blur and a shadow | Instant |
| Proof bar | "35+" counts up once when 50% visible | Static number |
| Client names strip | Slow infinite marquee, pauses on hover/focus, duplicated list `aria-hidden` | Static wrapped list |
| Section reveal | Fade + 16 px rise, once. Baseline: `IntersectionObserver` adds a class. Elements are visible if JS fails (class added by JS only) | Fade only |
| PIS section | Module chips stagger in; the diagram lines draw (SVG `stroke-dashoffset`) | Static |
| Service cards | Hover/focus: lift 4 px, shadow, icon nudge, red underline grows | Colour change only |
| How it works | Connector line fills as you scroll (CSS `animation-timeline: view()` inside `@supports`, else static) | Static |
| Buttons | Press scale 0.97; arrow slides 3 px on hover | Colour only |
| Page transitions | CSS cross-document view transitions (`@view-transition { navigation: auto; }`); header persists | Disabled |

## 8. Verification (definition of done for phase 1)
- `astro build` passes with no errors or type errors (`astro check`).
- Playwright smoke tests:
  - the H1 and primary CTA are visible above the fold at 375 px and 1440 px
  - the `tel:` link is correct
  - the PIS CTA pre-selects PIS in the form
  - form validation messages appear
  - with `prefers-reduced-motion: reduce` nothing moves (no transforms are applied)
  - with JS disabled all content is visible
- axe-core: no serious or critical violations.
- Lighthouse (mobile): ≥ 95 in all four categories; LCP, CLS and INP within budget.
- Unit tests for the small logic pieces (years-since calculation, form validation, service pre-select parsing).
- `CREDITS.md` lists every stock image with source, author and licence.
- Manual check that every proof claim on the page appears in §3's allowed list.

## 9. Open questions

**Q1. Is the ISO 9001 / 14001 certificate still valid? (owner to answer)** The certificate on the current site is from March 2019, and ISO certificates run for 3 years. ISO appears in 4 places: a hero trust tick, a proof-bar item, the Why LEGIA point, and the §11 badge. So **hero ticks, proof-bar items and Why LEGIA points are built from `src/data/proof.ts` with an `iso` flag, never hard-coded.** The outcomes:
- **Renewed:** show "ISO 9001 a 14001" with the current certificate. Link the new PDF.
- **Lapsed:** remove ISO from all 4 places. The tick and the proof item are replaced by "Servis všetkých značiek" and "Záruka na každý servisný zásah"; the Why LEGIA point becomes "Na trhu od roku 1991"; the badge is dropped.
- **Until answered:** the builder uses the "lapsed" variant (the safe default, nothing that could be untrue).

OHSAS 18001 is never shown, because that standard was withdrawn.

**Not blocking:**
- PIS platform support and the eKasa link. Copy stays generic until confirmed.
- Whether existing clients still use the old "Registrovaný klient" portal. If yes, add a footer link.
- Hosting target. This affects deployment only, not the build.

## 10. Left to the builder
- Exact fonts (within §5), the spacing scale, and component styling details.
- Final Slovak copy within the facts above.
- Choice of stock images (within §3 and §5) and their colour treatment.
- Which form service, within the §6.6 rules (decided in the hosting phase).
- File and folder layout beyond §6.5. The Astro project lives at the repository root next to `docs/`.

## 11. As built (phase 1, 14 Dec 2026)

Deviations from the spec above, all builder's calls:
- **References and technologies** (§6.2 items 10 and 11) share one section, "Dôverujú nám", with the client list on the left and the technologies on the right. The proof bar also carries a scrolling strip of the same client names.
- **The map facade** uses a drawn, stylised SVG map rather than an OpenStreetMap image, so there are no tile-licence or attribution concerns. Clicking "Zobraziť mapu" loads Google Maps.
- **VOP** links straight to the existing PDF (`/docs/vop-legia.pdf`), so there is no `/vop` stub page.
- **`text-wrap: pretty` was dropped** on paragraphs. On throttled mobile it cost about 2 s of layout work (Lighthouse performance went from 69 to 94).
- **Hero H1** reads "IT pre vašu firmu v Trenčíne. Od informačného systému po servis." It is shorter than the §6.2 draft and still names PIS first.

Measured: unit tests 19/19 (100% coverage of `src/lib`), Playwright 20/20 (desktop and mobile, including axe WCAG 2.2 AA, reduced motion and no-JS checks). Lighthouse mobile: Performance 94–97, Accessibility 100, Best Practices 100, SEO 100, LCP 0.9 s, CLS 0.

## 12. Phase 1b: interactive guide and scroll animations (approved 14 Dec 2026)

**Intent:** the owner liked the style but wanted the page to feel more interactive.

**Guide.** It replaces the "Čo potrebujete vyriešiť?" quick links. The four links stay as the no-JavaScript fallback.
- **Step 1, Kto ste?** (one choice): Firma / kancelária · Obchod, kaviareň, salón · Mesto, obec, organizácia.
- **Step 2, Čo riešite?** (at least one): PIS, eKasa, pokazená technika, sieť a Wi-Fi, kamery, tlačiarne a prenájom, firemná pošta.
- **Step 3, Ako rýchlo?** (one choice): súrne · do mesiaca · len zisťujem.
- **Result:**
  - A package is recommended when the visitor's type matches and at least 2 of their needs are in that package.
  - Otherwise the result lists the matching services, each linking to its page.
  - "Poslať dopyt" fills in the form: it selects the service and writes a summary of the answers into the message.
  - If the visitor chose "súrne", the main button becomes "Zavolať hneď".
- **Behaviour:** steps slide in, a progress bar fills, and there is a "Späť" (back) button. It works by keyboard, and each step change is announced to screen readers.
- **Logic** lives in `src/lib/guide.ts` and is unit-tested.

**Scroll animations** (all off or reduced to a fade with reduced motion; Lighthouse Performance must stay ≥ 94):
- a red scroll-progress line under the header
- hero photo parallax (desktop only)
- photos zooming out as they enter the screen
- service rows sliding in one after another
- "Ako to prebieha" circles turning red as the connector line reaches them
- package cards tilting toward the pointer (desktop with a mouse only)

### 12.1 As built (15 Dec 2026)

- **Guide:** `src/components/sections/Guide.astro`, with its logic in `src/lib/guide.ts` and its behaviour in `src/scripts/guide.ts`. It replaces `QuickPaths.astro`, whose four links are now the guide's no-JavaScript fallback.
  - Single-choice steps move on automatically after a mouse or touch pick. Keyboard picks don't, so arrow keys can't skip a step.
- **Header call to action** (owner request, 14 Dec). The red "Nezáväzná ponuka" button is larger and shines once after the visitor scrolls past the top section.
  - The phone shows "Teraz otvorené" during office hours (`src/lib/hours.ts`, Slovak time; public holidays not modelled).
  - Phones get a compact "Chcem ponuku" button beside the menu.
- **Scroll progress:** CSS only, `animation-timeline: scroll()`. Browsers without support show nothing.
- **Tests:** 35 unit tests, and 28 Playwright tests on desktop and mobile, covering the guide, the header call to action, reduced motion, no-JS and axe.
- **Performance is unverified against the ≥ 94 target.** This machine measured Lighthouse mobile at 72–80 on 15 Dec. A build with every phase 1b effect switched off scored the same or lower (73–74) in alternating runs, so the effects are not the cause. On 14 Dec the same test gave 94–97. Re-measure with PageSpeed Insights after deploy.

## 13. Phase 2: inner pages and legal content (as built, 15 Dec 2026)

**Request:** build the rest of the pages in order (PIS first, then the other services, then O nás and Kontakt) and copy the legal content from the old legia.sk.

**Pages**
- `/informacny-system-pis`: dark hero with key facts; a module switcher (keyboard-accessible tabs; without JS all modules are listed); "Prečo PIS"; contact pre-set to PIS. The full feature lists come from the old PIS page (`src/data/pis-modules.ts`).
- Eight service pages from one template (`src/pages/[slug].astro` → `ServicePageView`), with content in `src/data/pages/*.ts`. Each has a sticky "Na tejto stránke" bar when there are 3 or more topics, and its contact form is pre-set to that service.
  - `/ekasa`: the 2022 cash-rounding notice with a live rounding calculator.
  - `/mailove-riesenia`: Legia E-mail prices with a 3-month / yearly switch (works without JS).
- `/o-nas`: history 1991 → 1994 → 2020 (Bisnode A) → today, activities with links to the matching pages, references, billing details.
- `/kontakt`: a real H1, three quick-contact cards, the form, and billing details.
- `/ochrana-osobnych-udajov`: the original privacy text verbatim. The contact-form section is still marked "NÁVRH – na schválenie".
- Redirects: every old legia.sk address leads to its new page (`src/data/redirects.mjs`). The static build writes them as meta-refresh pages; set real 301s on the host when deploying.

**Decisions**
- Content lives in typed TS data files rather than Markdown, so the owner edits a single file per page.
- Prices and claims are copied unchanged from the old site.
- Platform OS versions, the 2019 eKasa price PDFs, the COVID IceWarp notice and the Exchange storage numbers were left out as outdated.
- The ISO award is still hidden (`ISO_VALID = false`).

**Owner to confirm**
1. Are the Legia E-mail prices (BASIC 8,80 €, BUSINESS 12,50 € per user per month, excl. VAT) still current?
2. The privacy text keeps the original typos "poručíme" and "tuto". Should they be fixed?
3. Approve the new privacy section on contact-form enquiries.
4. Should the 2020 Bisnode A rating stay in the O nás timeline?

**Checks:** 65 unit tests, 82 Playwright tests (desktop + mobile, axe on every page, no-JS fallbacks), `astro check` with 0 errors, build OK.
