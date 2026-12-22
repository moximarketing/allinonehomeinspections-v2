# All In One Home Inspections V2 — QA Report

Source of truth = the live Elementor editor at allinonehomeinspections.com (read-only
extraction). Content verbatim from live; flag-don't-fix on live content bugs (parity policy).

## 2026-06-12 — v2 build from live extraction

### Done

- **Cloned codebase adapted** from super-inspector-v2 (Texas) → AIO. All Texas-only routes,
  sections, content files, public images and Texas spec files DELETED (full-home-inspection,
  testimonials, blog index, star-reviews funnel, feedback API, spec-capture API, Texas
  homepage sections, source-content/, 170-post Texas blog data, star-reviews assets).
  Grep-confirmed zero dangling imports.
- **Global colors** updated in BOTH `GLOBAL_COLORS` (src/lib/elementor/data.ts) and the
  `@theme` tokens (src/app/globals.css), token names unchanged: brand-red=#75140C,
  brand-purple=#24333C (AIO dark slate), brand-lava=#98AAB7, primary=#24333C; added c5213f7
  (#FFFFFFD4). Renderer default/fallback colors re-pointed to the AIO palette.
- **Home** (/): live page 13126 rendered through the generic renderer; "Hero Footer" section
  swapped for the native scheduler component. FAQ section wrapped with `id="faq"` (nav +
  footer link to /#faq). Live -92px hero overlap kept (desktop + mobile torso overlap).
  Home metadata = live Rank Math values (spec/page-meta.json "home"). No breadcrumbs on home.
- **Scheduler (HeroFooter)** rebuilt field-for-field from the live "AIO Schedule Inspection
  Form": 2 steps; step 1 = name/email/phone + address/city/state/zip + sqft + Inspection Type
  (Standard Inspection w/ Termite | New Construction: Phase III Inspection | Sewer Camera
  Inspection); step 2 = year built (min 1900 max 2027), foundation select, conditional
  verbatim html labels (">20 Yrs: $50", "Pier and Beam $100"), 7 add-on checkboxes with
  prices, live Total, "How did you hear about us?" select (12 options verbatim), Back +
  Schedule Now. Success message verbatim; form hidden after submit. SMS consent verbatim.
  State field NOT pre-filled (live has placeholder "State" only — unlike Texas's "TX").
  Proven mobile patterns kept (full-width heading to button stop-point, --sif-mobile-mt
  overlap var, si-stub-field stacking).
- **Calculator math verbatim** from the live script (spec/extracted/html-script-home-8cb13d0.txt):
  $449 base ≤2000 sqft, +$0.16/sqft over 2000, >20-yr +$50, pier & beam +$100, add-on prices
  parsed from labels. Estimate slider 500–6000 step 50, track/progress/thumb #75140C.
  The live script's Houston −$50 and DFW-only HVAC/Pest branches are DEAD on this site
  (no location field exists) — intentionally not reproduced; no location field invented.
- **Header** rebuilt per template 10411: flat nav (Our Company · FAQ /#faq · Sample Reports
  external Spectora · Our Team · Reviews · Careers), phone (301) 373-6430 + "Contact Us"
  buttons, mobile accordion menu kept (works with flat nav).
- **Footer** rebuilt per template 10428, copy verbatim: "About All In One Home Inspections"
  + about paragraph; cert1/cert2.svg badges; Quick Links (Home, About Us, FAQ /#faq,
  Schedule Inspection /#schedule, Contact Us); Email/Phone/Hours icon boxes (Mon-Fri:
  8 AM - 10 PM / Sat-Sun: 9AM - 10PM); Hollywood MD maps embed; "© 2026 All In One Home
  Inspections. Site by Moxi." + Privacy/Terms.
- **Blog**: 6 posts at root-level slugs through the [slug] catch-all (lib/blog.ts adapted to
  spec/blog-posts-raw.json + blog-media.json; meta from spec/page-meta.json). /blog route
  DELETED (live has no blog index). Posts in sitemap. Blog image URLs extracted →
  spec/image-map.json + spec/blog-image-urls.txt (26 URLs) for the fetch process.
- **Reviews page**: `[trustindex no-registration=google]` shortcode → native client component
  (src/components/site/trustindex.tsx) rendering the live `.ti-widget.ti-goog` div + loading
  cdn.trustindex.io/loader.js?wp-widget.
- **About page video** (youtu.be/Pi6Rp6bTzJU): renderer video case verified — handles
  youtu.be URLs (youtube-nocookie embed).
- **Cookie policy** hero photo stripped (same container id 8abaaa2 as the Texas clone) →
  policy-page gradient header per playbook B.17. Privacy/terms unaffected (no photos in data).
- **Lead delivery** (lib/lead.ts): FROM_NAME "All In One Home Inspections"; subject
  "New message from All In One Home Inspections" on ALL forms; recipients — schedule +
  contact → office@allinonehomeinspections.com, careers → careers@yoursuperinspector.com;
  RESEND_BCC env kept; stub mode (no key → log + thank-you) kept; careers multipart resume
  upload kept.
- **Google Sheets** (lib/sheets.ts): same service account as Texas; schedule →
  1vwK8u…amOc tab "AllInOne" (include_html: static html-field texts in row); contact →
  1uQnp…cHl54 tab "AllInOne". Feedback/careers sheets removed (none on live). Row format
  follows the Texas pattern minus the location column (AIO form has none) — 18 cols for
  schedule. Fixed UTC-5 timestamps replicated (see flags).
- **Chrome/meta**: GT-KVMWHPV in layout.tsx; metadataBase https://allinonehomeinspections.com;
  sitemap (11 pages + 6 posts), robots, manifest, 404, error boundary, llms.txt all
  AIO-specific. star-reviews.css → si-utilities.css (sr-* styles stripped; load-bearing
  si-* mobile utilities kept). brand.config.ts rewritten with AIO facts. next.config.ts:
  Texas redirects dropped (kept generic wp-sitemap.xml → sitemap.xml for GSC continuity);
  security headers kept.
- **Build**: `npx tsc --noEmit` clean; `npm run build` succeeds (all 11 pages + 6 posts SSG).

### FLAGS — live clone-artifact bugs (duplicated verbatim per parity policy)

1. **About page meta description mentions "Super Inspector Las Vegas"** — live Rank Math
   value on /inspectors-mission-super-team/ is a Las Vegas leftover. Duplicated verbatim;
   needs a Joel decision to fix post-launch.
2. **Live email subjects are clone artifacts**: live sends 'New message from "Super Inspector
   Texas | Home Inspection Company"' on contact/careers (schedule uses the correct AIO name).
   V2 unifies ALL forms to "New message from All In One Home Inspections".
3. **Careers recipient is careers@yoursuperinspector.com on live** — a Texas-domain inbox.
   Replicated as-is; confirm with Joel whether AIO careers mail should go to an AIO inbox.
4. **Form names are Las Vegas leftovers** in the live data: "LV Contact Form",
   "LV Pricing Estimate Form". Cosmetic (internal names); replicated where they surface
   (contact form posts `form: "LV Contact Form"` for sheets gating).
5. **"Real Estate Agent? Click Here" links off-domain** to
   yoursuperinspector.com/agent-scheduler-all-in-one-dc-maryland-virginia/ — the AIO agent
   scheduler is hosted on the Texas domain. Kept verbatim (external link).
6. **Header logo filename**: live serves the AIO artwork under the Texas filename
   cropped-Super-Inspector-Texas-Trademarked-04.png (used for the header); footer
   theme-site-logo resolves to All-In-One-Logo.webp. Both wired; verify visually once
   image files arrive (the two may be intended to match).
7. **Quote box static "$1,250"** heading in the live data is overwritten on load by the live
   JS ($449 at the 2,000-sqft default). V2 renders the computed price — matches live
   post-JS behavior.
8. **Thin/buggy live meta values duplicated verbatim**: careers description = the SMS consent
   sentence; contact description = "(301) 373-6430"; reviews = "Our Reviews See All Reviews";
   privacy-policy + terms-of-service descriptions are EMPTY.
9. **Inspection Type select carries placeholder "Enter Phone Number"** in the live field
   settings (copy-paste artifact; never user-visible on a select). Not reproduced.

### FLAGS — pending assets / verification

10. **Image files NOT downloaded yet** — every reference is wired to /images/source/<file>;
    the complete fetch list is spec/image-map.json (117 files; includes page images, header
    logo png, All-In-One-Logo.webp, cert1.svg/cert2.svg footer badges, footer icon SVGs,
    team photos + size variants, 5 careers job-description PDFs) and spec/blog-image-urls.txt
    (26 blog URLs). Until fetched, images 404 locally.
11. **Favicons + OG image pending** — Texas-branded favicon.ico/icon.png/apple-touch-icon/
    og-image.webp deleted, nothing shipped (layout metadata + manifest flag this; no broken
    references emitted). Need AIO icon set + 1200×630 OG image before launch.
12. ~~4 ekiticons glyphs pending font extraction~~ **RESOLVED (same session)**: detective,
    file-2, smartphone, star extracted from the live elementskit.woff via fontTools
    (pipeline verified byte-identical against the existing "checkmark" glyph) and added
    to src/components/ui/ekit-icons.tsx.
13. **Google Maps place-ID embed needed** (Moxi standard: business-name label + reviews pin)
    for footer + contact page. Currently the live address-query embed
    ("All in One Home Inspection LLC, Hollywood,MD"). Need the confirmed Place ID.
14. ~~Sheets row mapping needs verification~~ **VERIFIED (same session) against the real
    failed-queue payload** (wp-admin → Tools → Form Sheets Queue, submission #2):
    18 columns exactly as implemented in sheets.ts — Timestamp | Full Name | Email | Phone |
    Full Address | City | State | Zip Code | Square Feet | Inspection Type |
    Year Home Built (+20 Yrs: $50) | Foundation Type | Home Age $50 | Pier & Beam $100 |
    Subtotal | Service Add-Ons | Total | How did you hear about us?. Live values confirm:
    timestamp fixed UTC-5 ("2026-04-25 17:34:03" for a 22:34:03Z event), sqft formatted
    "3,700 sqft", unselected select stores its placeholder text ("Choose Your Foundation
    Type"), statics verbatim, Total = live JS text ("Total: $771").
    ⚠️ **JOEL ACTION — lost lead on LIVE**: that queue row (AIO Schedule Inspection Form,
    2026-04-25, HTTP 503 Google Sheets error) never reached the sheet. Hit **Retry** in
    wp-admin → Tools → Form Sheets Queue on allinonehomeinspections.com.
15. **Sheets timestamps use FIXED UTC-5** (manual offset, NOT DST-aware) — replicated from
    the live WP install. During EDT (UTC-4) live timestamps run 1h behind wall clock;
    flagging in case Joel prefers America/New_York at cutover.
16. **Trustindex embed needs visual verification** against live /reviews/ (widget hydrates
    client-side from cdn.trustindex.io; confirm the no-registration variant renders the same
    Google cards).
17. **Sitemap intentionally omits the Awaiken demo "projects" URLs** that the live WP sitemap
    still includes (theme demo junk; not real pages).
18. **brand.config unknowns**: street address + zip (Hollywood, MD only), legal entity
    (do NOT assume Texas's MWW Services Inc.), license numbers, founding year, social
    profile links (none found in extracted templates), Google reviews URL/Place ID,
    AggregateRating numbers (live title claims 4.9★/1,400+ — schema omits until confirmed).
19. **/#faq anchor**: live menu links to /#faq but no css_id exists in the extracted page
    data — v2 adds id="faq" around the home FAQ section so the link works. Verify scroll
    position vs live.
20. **Utilities page "New Form"** posts through /api/contact but is NOT connected to the
    contact sheet (live plugin only connects the contact-page form); gated by form name.
    Verify against live plugin config at cutover.
21. **Preview-deploy canonicals** will point at the production domain (metadataBase =
    https://allinonehomeinspections.com) — standard Moxi staging behavior.

## 2026-06-12 — Post-build hardening (orchestrator pass)
1. **Form delivery config stripped from client payload** — the generic form renderer was
   serializing the live widget's `email_*`/`efs_*` settings (recipient addresses, subjects,
   sheet URLs) into the page HTML. Now filtered at the render boundary.
2. **4 missing ekiticons glyphs installed** (see updated flag 12) — extraction pipeline
   verified byte-identical against the existing "checkmark" glyph.
3. **Sheets row format VERIFIED** against the real failed-queue payload (see updated flag 14)
   + JOEL ACTION: retry the lost Apr-25 lead in wp-admin → Tools → Form Sheets Queue.

## 2026-06-20 — Vercel Git connection verified

Git push-to-deploy connected (live `allinonehomeinspections` project → moximarketing/allinonehomeinspections-v2 `main`). This line is a harmless end-to-end deploy test.

## 2026-07-08 — /utilities QA (branch `feat/utilities-qa`)

Layout/CSS only, save for the one approved hero H1 copy edit. `/utilities` is page 14627
through the generic renderer. Because the hero and first-content-row element ids
(`8abaaa2`, `130a783`, `2e056a3`, `d468e4f`, `db77b24`) are SHARED across 8–9 pages, those
edits are made in a page-scoped transform on the utilities page's own element objects
(`transformUtilities` in `src/lib/elementor/data.ts`, same pattern as the cookie-policy
`stripHeroPhoto`) — never global `.el-id` CSS, which would leak. The secure-card and form-card
ids are UNIQUE to utilities, so those are handled in `src/app/si-utilities.css`.

### Done

1. **Hero restructured to mirror SI TX** (`transformUtilities`): removed the eyebrow pill
   (`9f3958c` "AIO's Home Services Team") and the subhead (`de36b35` "Helping homebuyers
   across DC, Maryland & Virginia…"); set the H1 (`130a783`) to **"AIO's Home Services Team"**
   (the one approved copy change); tightened hero `min_height` 475 → **400px** to match TX.
   The shorter, bottom-aligned block drops the injected "Home / Utilities" breadcrumb clear of
   the sticky nav — **fixes the breadcrumb clipping**. Exactly one H1 remains.
2. **First content ("Real People Who Make Your Move Easier") → text-left / image-right.** The
   right column (`db77b24`) pointed at `Texas-Home-Inspections-in-Austin-TX.webp`, which was
   never downloaded (confirmed 404 in dev logs) → column rendered empty. Dropped the broken
   background and injected a real **next/image** panel using the SI TX call-center photo
   (`/public/images/call-center.webp`, copied from the read-only super-inspector-v2 source —
   the live sites 403 hotlinks). Styled as a rounded cover panel via the unique
   `.el-aio-util-photo` class (420 / 340 / 300px per breakpoint). Stacks full-width below the
   text on phones (`flex_direction_mobile: column`, `width_mobile: 100%`, existing `order:99`).
3. **"Secure Handling, Then Deleted" — white card removed** (`5d6d62ec`, including the
   "Encrypted intake · used once · never stored" line). Remaining text column centered on the
   rail and constrained to a 720px reading width, center-justified (eyebrow + heading +
   paragraphs), full-rail section.
4. **"Need Help Getting Set Up?" form card centered** within its section (`.el-6775f3ae`
   margin auto) — was pinned left at ~65% width with dead space on the right.

### Verified

- **Build clean** (`npm run build`, 29 pages, no type/lint errors).
- **City/State are NOT defaulting to "TX"** — render empty `Enter City` / `Enter State`
  placeholders (SI LV bug not present here). Confirmed visually + in `stub-form` (select
  `defaultValue=""`).
- **Zero cross-site leakage in the rendered output** — visible text and raw HTML both scanned:
  no "Super Inspector / Texas / Houston / Dallas / Vegas / Nevada / Austin". Only asset ref is
  `call-center.webp` (neutral filename) served through `/_next/image`.
- **Other pages untouched** — shared-id pages verified: `inspectors-mission-super-team` still
  renders its own hero + its own `db77b24` background image; home hero H1 unchanged. The
  transform mutates only the utilities page object; the two utilities-only CSS classes are
  unique.
- Dev-server review pass on the hero + all four sections at desktop; mobile stacking verified
  via emitted media-query CSS.

### Flagged (pre-existing, not touched — parity policy)

- **F-UTIL-1 — dead cross-site email config on the utilities form** (`1e9e6424`): Elementor's
  native `email_subject` / `email_from_name` (and `_2`) still say *"Super Inspector Texas |
  Home Inspection Company"*. **Not used and not rendered** — AIO forms submit to
  `/api/schedule`+`/api/contact` → `lead.ts`, not Elementor email, and `form_name` is the
  generic "New Form". No visible or functional leak, but worth scrubbing from the source
  extract at some point. Left as-is (parity).
- The raw `spec/all-pages-elementor-data.json` still carries the old broken
  `Texas-Home-Inspections-in-Austin-TX.webp` bg ref on `db77b24`; the runtime transform
  strips it, so it never reaches the DOM. Left in the extract for parity.

### Follow-up — invisible "What We Help You Set Up" card icons (render-layer fix)

**Symptom:** the four cards in the "What We Help You Set Up" section (Internet, Live TV, Home
Security, Utility Info & Vendors) showed no icon — blank space where a red badge should be.

**Root cause diagnosed (NOT the SI TX cause):** these are core Elementor `icon-box` widgets
(`NativeIconBox`) with **ekiticons** glyphs (`icon-wifi` / `icon-monitor` / `icon-shield`) — no
Font Awesome involved — set to Elementor's **`view: "framed"`** with `primary_color` = white
(glyph) and `secondary_color` = `#75140C` (brand red, the disc fill). The glyph WAS rendering
(confirmed the real wifi SVG path in the DOM) but at `color:#FFFFFF` with **no disc** — the
renderer only drew a background disc for `view: "stacked"`, so a framed icon was a white glyph
on a white card = invisible. This is the **SI LV** bug, not the SI TX `fas fa-bolt` FA-glyph
bug. AIO /utilities has **zero** Font Awesome icons / no fa-bolt / no "Electricity" card, so
adding `fa-bolt` to `FA_ICONS` would have been dead code — deliberately **not** done.

**Fix (additive, mirrors SI LV):** added a `framed` branch to `NativeIconBox`
(`src/components/elementor/render.tsx`) — for `view: "framed"`, fill the disc with
`secondary_color` and draw the glyph in `primary_color` (with `border-radius:50%` and an
`align-self` pin so the disc doesn't stretch into an ellipse in a stretch-default flex column).
The `stacked` / `default` / `inline` paths are byte-for-byte unchanged (verified: for `stacked`
the ternaries resolve identically and no `align-self` is added).

**Verified:** all four cards now render a **red disc + white glyph** (matching live);
`npm run build` clean (29 pages); `FA_ICONS` untouched (`fa-bolt` count = 0); `view: "framed"`
is utilities-only across the whole site (home's icon-boxes are `stacked` and render via a
native component, 0 `NativeIconBox` spans in home output) → no other page affected.

Not merged/pushed — awaiting Joel's review.

### Deploy + hero-spacing follow-up (2026-07-08, later)

- **Deployed:** `feat/utilities-qa` committed → merged to `main` (`--no-ff`) → pushed. As with
  SI TX / SI LV, the git-push production build did **not** auto-alias the custom domain — it
  stayed on the old deployment until a manual `vercel promote <new-deploy> --scope
  moxi-marketing`. After promoting, allinonehomeinspections.com/utilities verified live with all
  fixes (hero, photo, secure, form, red-disc icons). **Cadence note for these Moxi sites: a git
  push does not move the domain alias — always `vercel promote` (or check the alias) after push.**
- **Hero vertical spacing corrected:** the first pass set the hero `min_height` to 400px, taken
  from the Elementor-*rebuild* extract — but the true reference is the live hand-built TX hero
  (yoursuperinspector.com/utilities), which is **464px** with ~256px above the breadcrumb. 400px
  left AIO compressed (only ~154px above the breadcrumb). Raised `min_height` 400 → **500px**
  (hero is flex-end aligned, so the extra height becomes top breathing room). Measured result:
  hero-top→breadcrumb **254px** (TX 256), breadcrumb→H1 19px (TX 24), bottom padding kept at
  75px — breadcrumb now clears the nav with TX's rhythm. Layout only; no copy touched; only the
  hero container's min-height changed. Awaiting Joel's side-by-side review before push.

## 2026-08-19 — Calculator base price $449 → $499 (branch `pricing-base-2026-08-19`)

### Done

- **`brand.config.ts:102` — `pricing.base` 449 → 499.** This is the single source of truth: the
  calculator reads it via `const P = brand.pricing` (`src/components/sections/hero-footer.tsx:28`)
  and computes at line 69 as
  `sqft <= P.sqftThreshold ? P.base : P.base + (sqft - P.sqftThreshold) * P.perSqftOver`.
  **Base only.** `sqftThreshold` (2000), `perSqftOver` (0.16), `olderHomeSurcharge` (50),
  `pierAndBeamSurcharge` (100), the slider bounds (500–6000, step 50, default 2000) and **all
  seven add-on prices** are unchanged. Total code diff: one line.
- **`src/components/sections/hero-footer.tsx:10`** — file-header comment refreshed
  `base $449` → `base $499`. Documentation of the constant changed; zero runtime effect.
- **`public/llms.txt:24`** — `$449` → `$499`. Number only, line not reworded. This file is
  **live-served at `/llms.txt`** and read by AI crawlers, so a stale price here is a public
  wrong-price surface, not just an internal doc.
- **`public/llms.txt:26`** — septic add-on `$250` → `$400`. **Pre-existing bug, not caused by
  this change:** `ddaea69` (2026-07-15) raised the septic price in `brand.config.ts` but never
  updated `llms.txt`, so the public file understated septic by $150 for 35 days. Line 26 contains
  two `$250` tokens (sewer camera and septic) — the edit was anchored on `septic $250` so sewer
  camera was untouched.
- **`CLAUDE.md:19`** — calculator base `$449` → `$499`.

### Verified

- **Add-on audit, `llms.txt:26` vs `brand.pricing.addOns`, parsed token-by-token:** sewer camera
  $250 ✓, repair cost estimation $100 ✓, **septic $250 ✗ → fixed to $400**, pool $150 ✓, water
  quality (bacteria & total coliforms) $75 ✓, water quality (bacteria, total coliforms, lead &
  nitrate) $225 ✓, mold $300 ✓. **Septic was the only drift.**
- **The two "water quality" entries are NOT a copy-paste error** — they are a basic vs. extended
  panel pair: `Water Quality Test (Bacteria & Total Coliforms)` $75 and `Water Quality Test
  (Bacteria, Total Coliforms, Lead & Nitrate)` $225. Labels match `brand.config.ts` exactly.
  Left alone deliberately.
- **Calculator math on the deployed preview**, all three of 1280 / 1440 / 390 (1440 and 390 via a
  same-origin iframe pinned to those CSS widths — `resize_window` is a no-op on a 1280-CSS-px
  display): default 2,000 sqft → **$499**; 500 → $499; 1,200 → $499; 1,500 → $499; 3,000 →
  **$659** (= 499 + 1,000 × 0.16); 4,500 → $899; 5,000 → $979; 6,000 → $1,139 (slider max).
  The +$160 at 3,000 sqft is the proof the $0.16/sqft escalation is untouched — only the constant
  it starts from moved.
- **`tsc --noEmit` clean** (exit 0). No `next build` run locally; no dev server touched.
- **Repo-wide `449` sweep after the fix:** zero live-served textual hits in `public/` or `src/`.
  The ten remaining matches are all SVG/glyph path coordinates (`ekit-icons.tsx` lines 5, 9, 16,
  21, 35, 37 and four `public/images/source/*.svg`). `spec/*` still contains the legacy WordPress
  calculator at 449 and was **left byte-exact on purpose** — it is the read-only extraction and
  the parity baseline, and it is dead code (`src/app/page.tsx` renders a native composition and
  never reads the Elementor home data).

### Flagged (not changed)

- **CallRail DNI scope.** `67a33ee` installed `swap.js` in the one root `layout.tsx`, so the
  script loads on **every** route (6 static + `[slug]` over 11 Elementor slugs + 6 blog posts;
  confirmed live on `/our-company/`, `/careers/`, `/reviews/`, `/privacy-policy/`,
  `/contact-us/`). There are no PPC landers to isolate it to. **But the number swap does not fire
  on organic traffic:** the company's single tracker (`TRK019f673700c87166a3fa9b6b7740a5c6`,
  "Website pool", session, active, 4 numbers) has `source = {"google": ["paid"]}`, so only
  Google-Ads-attributed sessions get a pool number; organic/direct/referral see the house line
  (301) 373-6430. Company identity confirmed correct — `masked_id` 947798439 matches the script
  URL and the API name "All In One Home Inspections - Moxi" (checked deliberately: it is close to
  947289090, a *disabled* Target Home Inspections company in the same account, but distinct).
  Two things that *do* reach organic: `swap_cookie_duration` = **6 months** (a visitor who once
  arrived via Ads keeps the tracking number across later organic visits — by design), and
  `form_capture` = **true** (CallRail observes form submissions wherever `swap.js` loads).
  `67a33ee`'s message says "inert until the pool is active" — that is now **stale**:
  `dni_active` is `true`. Code unchanged and correct; only the commit message is out of date.
- `qa-report.md`'s own earlier sections still quote $449 (2026-06-12 lines 34 and 96) as a record
  of what the build was at that time. Left as historical record.

## 2026-10-13 — SDB booking promo card (feat/sdb-promo-popup)

Client-approved: $50 off an inspection, mention code SDB, Wed Oct 14 – Mon Oct 19, 2026; booking
must be confirmed the same day the offer is provided, inspection can be a future date. Ported from
the Super Inspector TX build (behavior + structure only; AIO brand, phone, tokens).

**Build**
- `src/lib/promo.ts` — window `[2026-10-14T00:00-04:00, 2026-10-20T00:00-04:00)` (America/New_York,
  EDT, exact). Evaluated in the browser, never at build time.
- `src/components/site/promo-banner.tsx` (mounted in layout) — 340px card bottom-right above the
  a11y FAB (≥768); compact card clear of the FAB column (<768), held while the cookie banner is open.
  Dismiss → sessionStorage for the visit. Not rendered on /lp/ or /go/ paths. Phone (301) 373-6430
  from `brand.business.phone`; Book Now → `/#schedule` (HeroFooter scheduler).
- `cookie-banner.tsx` now toggles `html.si-cookie-open` while open (only consumer: `.si-promo`).
- `?promo=preview` shows it before Oct 14 only ("Preview — goes live Oct 14"); hidden after Oct 19
  even with the override.

**Verified (dev :3012, headless Chromium at exact 1440/1280/390)** — 13/13 Eastern-time boundary
cases; preview visible at all three widths with zero overlap/overflow; hidden today without the
override (1440 + 390) and with `?promo=1`; hidden on /lp/test; held at 390 while cookie banner open,
appears after Accept; dismissal survives reload; browser clock at Oct 14 00:00:30 ET / Oct 19 23:59
ET → live; Oct 20 00:00:30 ET → hidden with and without override; open tab across Oct 19→20
midnight auto-hides.

- ⚠️ FLAG: no promo-code field anywhere in AIO booking (scheduler has none; "How did you hear about
  us?" is a fixed dropdown). Copy says "Mention code SDB when you book." Code is not captured in leads.
- ⚠️ FLAG: no /promotions page exists on AIO — nothing to update.
- ⚠️ FLAG (pre-existing): at 390 the open cookie banner (16→374px) runs under the a11y FAB
  (310→366px). SI TX has a collision guard for this; AIO doesn't. Not touched.
- ⚠️ FLAG (pre-existing): robots.ts disallows /lp/ with no AdsBot-Google allow block. No /lp/ pages
  exist today, so harmless now — add the AdsBot block before any lander ships.

## 2026-11-10 — Pricing: Repair Cost Estimation add-on $100 → $60

Client request. Branch `rce-60` (`1d150dc`) → merged to main `666abbb` → `vercel --prod` →
production `dpl_JAXDkyqYmqKvLrgWwULfgVVDVPAV` (allinonehomeinspections-j1d3npzwb), deployed from
a clean checkout of main.

**Changed**
- `brand.config.ts` `pricing.addOns` — "Repair Cost Estimation: $100.00" → "$60.00". This is the
  shared config the calculator reads (label + total parsed from it); the same label string goes to
  the lead email and the Sheets row. No scheduler integration or service ID depends on it.
- `public/llms.txt` — repair cost estimation $100 → $60 (number only).

**Verified** (headless Chromium, exact 1440 / 1280 / 390; preview, then allinonehomeinspections.com;
apex + www aliases confirmed on the new deployment via the Vercel API)
- Add-on reads "Repair Cost Estimation: $60.00"; checking it moves Total $499 → $559 (2,000 sqft)
  and unchecking returns it. 3/3 widths pass. Step 2 never submitted, so no test lead was sent.
- No other visible repair-cost price on the live homepage.

**Flags**
- Archival live-WordPress snapshots (`spec/all-pages-elementor-data.json`,
  `spec/extracted/*`) still show $100; they are not rendered. Left as-is.

## 2026-11-11 — Remove Dan Deboodt; hero technician → SI technician with AIO chest logo

Client (Josh Musser, Super Home Services): Dan Deboodt was let go. Branch `remove-dan-hero-swap`.

**Dan removed**
- `inspectors-mission-super-team-the-team/page.tsx`: his INSPECTORS card (name, MREC #35878,
  dan@ email, (405) 414-6712) and `public/images/team/dan.webp`.
- He had no bio route, no Person schema, no sitemap entry and no other text reference, so no 301.
- Certified Inspectors is now 5 cards → the group renders with `centerLastRow` (flex-wrap, widths
  reproduce the 1/2/4-col grid + gaps) so the lone 5th card centers instead of orphaning left.
- Hero cutout `public/images/hero-inspector.webp` was Dan → deleted, and the unrendered
  Elementor-era copy `public/images/source/new-backgroundless-image-6.png` (also Dan) deleted.

**Hero technician**
- New `public/images/hero-inspector-aio.webp` = SI `new-backgroundless-image-2.webp` with ONLY the
  chest logo changed (S + ® → All In One, red roof / white swoosh + "IN" / red "ALL" "ONE").
  Made by ChatGPT editing the original pixels (attempt 2; attempt 1 regenerated the man and was
  rejected). Verified: only a 100×76px chest box differs from the SI original; alpha identical.
- Alpha cleanup: body alpha 248–254 (lossy-WebP artifact in the SI source) snapped to 255; 318
  near-white edge pixels at mean alpha ~8 zeroed. Corners/edges alpha 0; checked over dark + white.
- Canvas 1271×1920, pad L378/T127/R130/B0 = SI file, so the hero's existing 47px right-pad anchor
  (measured for that file) and the mobile crop need no change. No hero sizing values changed.
- Alt stays `alt=""` — both hero slots are decorative and `aria-hidden` (same as SI).

**Also (standing rule)**: `globals.css` gained the Tailwind v4 `@source not` doc exclusions.
Generated-class diff: only `invert` and `isolate` dropped, both doc-only (playbook / this report).

**Verified on preview** `allinonehomeinspections-3d6w44s0l` (commit `773d5a0`), headless Chromium at
exact 1440×900 / 1280×800 / 390×844 (mobile, DPR 2). Artifacts: `~/moxi-inbox/aio-hero/verify/`.
- Home + team: HTTP 200, zero console errors, zero ≥400 responses, zero broken images, no
  horizontal scroll, at all three widths.
- Hero: painted body rect overlaps none of the hero h1/p/links (computed from the object-contain /
  object-cover geometry); head 245–255px below hero top on desktop; no halo on the house photo.
  Mobile: waist-up crop under the trust row, sits on the quote card.
- Team: Certified Inspectors = 5 cards; 5th card centered on the rail at 1440/1280 (563+314/2 =
  720 = rail center at 1440); single column at 390.
- All 17 sitemap URLs: 200 and rendered HTML free of "Deboodt" / "dan@allinone" / "dan.webp" /
  "35878" / the word "Dan". `/images/team/dan.webp` and `/images/hero-inspector.webp` → 404.

**Flags**
- Chest logo renders ~35 CSS px wide on desktop / ~16px on mobile (same scale the S logo had):
  reads as the AIO mark (white swoosh + red roof + white "IN"), but the brand-red #75140C "ALL" /
  "ONE" are low-contrast on navy at that size. Option: brighten the red inside the logo box only.
- Hero `alt` left empty: both technician slots are decorative + `aria-hidden` (SI does the same).
- Pre-existing, not touched: cookie banner at 390 sits under the a11y FAB (Decline button is
  partly covered); 390 trust row wraps to narrow 3-line columns; Leadership (6) still leaves a
  2-card second row left-aligned at 1440/1280.

## 2026-11-13: "Home Utilities Setup" footer link (branch `footer-utilities-link`)

- /utilities had no inbound links from the nav or footer. Joel asked for the same link change as Super Inspector (nav dropdown + mobile menu + footer services list), but AIO has a flat nav with no dropdowns and no footer services list. **Joel's decision: footer Quick Links only.** The header and mobile menu are untouched.
- `src/components/layout/footer.tsx`: QUICK_LINKS gets "Home Utilities Setup" → /utilities/ at the end. Nothing else changed.
- The /utilities page has no energy-audit content (checked live 2026-11-13), so no content change.

## 2026-12-22: Readable labels in lead emails (branch `fix/form-email-labels`)

- Lead emails printed raw field keys ("field_7e539c7", "sqftscheduling"). All four live forms (/utilities, homepage scheduler, /contact-us, /careers) now use their own on-page labels: `src/lib/form-labels.ts`.
- /utilities is keyed by Elementor form id `1e9e6424`, sent as `form_el_id` and stripped in handleLead() before Sheets and email. Its ids differ in meaning from Super Inspector's (c58d5de = City here).
- Recipients, BCC, subject and Sheets rows unchanged. The label column now wraps so long careers questions fit.
- Check: `scripts/check-form-emails.mts` (sends nothing).

## 2026-12-22: /utilities SMS consent + email title (branch `fix/utilities-consent-and-title`)

- SMS consent added under the /utilities form button: wording copied from this site's contact form/scheduler (`src/components/site/sms-consent.tsx`). Notice only, no checkbox, nothing stored, as on those forms.
- The utilities lead email is titled "Utilities Help Request" instead of "New Form" (`withFormTitle` in `src/lib/form-labels.ts`, keyed by form id, email only).
