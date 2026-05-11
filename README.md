# Hermosillo ¿Cómo Vamos? — Design System

> *"Hacer de lo público un reto."*

A design system for **Hermosillo ¿Cómo Vamos?** (HCV) — a non-partisan, non-profit civic organization based in Hermosillo, Sonora (México) that promotes citizen participation, monitors public policy, and publishes research to make Hermosillo a better place to live.

---

## What HCV is

HCV is a citizen-observatory: a meeting point for *ciudadanos, organizaciones, colectivos, activistas, académicos y especialistas* who reflect, share knowledge, and push the public conversation around the city forward. Output is mostly:

- **Indicator reports** ("Informe de Indicadores", "Encuesta de Percepción Ciudadana")
- **Topical agendas** (water, mobility, security, environment, regulatory reform)
- **Articles & op-eds** on civic life
- **A regulatory-reform sub-site** (`mr.hermosillocomovamos.org`)

The tone is *serious-but-accessible*: this is research-driven advocacy, not activism-as-aesthetic. The visual language is **warm, earthy, desert-inspired** — anchored in the Sonoran landscape that surrounds Hermosillo.

---

## Sources used to build this system

| Source | URL / Path | Notes |
|---|---|---|
| Live site | https://hermosillocomovamos.org/ | Primary visual + content reference (WordPress + Elementor) |
| Reg-reform site | https://mr.hermosillocomovamos.org/ | Sibling product |
| Repo | `arturodz/hcv-design-system` (GitHub) | **Empty at time of import** — no tokens / components recovered |
| Logo upload | `uploads/Logo-Hermosillo-como-vamos-125x59-2.png` | Wordmark (now in `assets/logo-hcv.png`) |
| Brand colors (user-provided) | `#ca752d` orange · `#eaae3c` yellow · `#3c3936` warm-charcoal | Sonoran-desert palette |

Because the GitHub repo had no committed files and the live site is a WordPress theme (not a component library), this system was assembled from **observation of the live site + the brand brief**. Anything below that feels invented is a *best-effort match* — flagged where it matters.

---

## Index — what's in this folder

```
README.md                ← you are here
SKILL.md                 ← Agent-Skill manifest (download-friendly)
colors_and_type.css      ← All tokens: colors, type, spacing, radii, shadows
assets/
  logo-hcv.png             Original wordmark
  logo-hcv-stacked.svg     Stacked / mono variants
  pattern-saguaro.svg      Repeating desert-line motif
  texture-paper.svg        Paper-grain background tile
fonts/                   ← Webfont files (Google Fonts — see "Substitution" below)
preview/                 ← Cards that populate the Design System tab
ui_kits/
  website/                 HCV.org-style marketing UI (hero, article cards,
                           publication shelf, footer, nav)
```

---

## ⚠️ Font substitution flagged

The live site loads Google Fonts via Elementor; the specific families used are **Open Sans** (body) and a **Montserrat / Poppins-ish** display face. The repo did not include licensed font files, so this system uses **Google Fonts directly** via `<link>` (see `colors_and_type.css`). If HCV has a licensed brand font, please drop the `.woff2` files into `fonts/` and we'll swap the `@font-face` declarations to match.

---

## CONTENT FUNDAMENTALS

**Language.** Mexican Spanish, formal-warm register. *Usted* is avoided; the org speaks in the first-person plural ("**Somos** una iniciativa…", "**Promovemos** la participación ciudadana") and addresses the reader in the second-person plural with the verb implicit ("Te invitamos a…"). Never *you/usted*; never English unless a proper noun.

**Tone.** Research-grade but invitational. Three modes:
1. **Mission voice** — declarative, civic-minded. *"Hacer de lo público un reto."* / *"Construir un mejor lugar para vivir."*
2. **Reportorial voice** — neutral, data-forward. Article headlines pose questions: *"¿Quién gana con una ciudad ineficiente?"*, *"¿Cómo vamos con el transporte público?"*
3. **Invitation voice** — second-person, warm. *"Te invitamos a visitarnos."* / *"Saber más."*

**Casing.** Sentence case everywhere — including section headers ("Nuestro modelo de incidencia", "Publicaciones"). Title Case is reserved for proper nouns and publication titles. Headlines often include the brand's signature double-punctuation: **"¿Cómo Vamos?"** (with both the inverted opening question mark AND the closing one — this is *non-negotiable* Spanish typography and a piece of the brand mark).

**Punctuation tics.**
- **`¿…?`** as a rhetorical device — the org's name *is* a question. Lean in.
- **Em-dash sparingly.** Spanish uses commas where English would dash.
- **Lists are full sentences**, not fragments.

**Things to never do.**
- ❌ No emoji. This is a civic organization, not a startup.
- ❌ No exclamation points outside genuine celebration.
- ❌ No anglicisms ("engagement", "stakeholders") — say "ciudadanía", "actores", "involucrados".
- ❌ No motivational slogans ("¡Juntos podemos!"). The work speaks; the copy reports.

**Sample phrases to reuse.**
> "Somos una iniciativa sin fines de lucro, apartidista."
> "Hacer de lo público un reto."
> "Construir un mejor lugar para vivir."
> "Promovemos la participación ciudadana."
> "El monitoreo, la evaluación y el impulso de políticas públicas."

---

## VISUAL FOUNDATIONS

### Palette
The system is built around a **desert-earth triad** plus a deep neutral:

- **Terracotta `#ca752d`** — primary. The sun-baked-clay color of Hermosillo at golden hour. Used for primary CTAs, links, key data points, and the brand's signature in the wordmark.
- **Adobe-yellow `#eaae3c`** — secondary. Highlight, accent, callouts. Pairs with terracotta in two-tone backgrounds and section headers.
- **Warm charcoal `#3c3936`** — primary text + footer/nav. *Not* black — this gray has brown in it (warmer than `#333`).
- **Bone / paper `#f6f1ea`** — page background. Off-white with a touch of cream so the warm palette doesn't fight a cold white.

Plus small functional accents: `#5b7c4a` (success / dato positivo, mesquite green), `#a4351d` (warning / dato crítico, cooked-brick), `#6a5a4a` (muted text, dry-soil brown).

### Typography
- **Display / headings — Montserrat** (600–800). Geometric sans, civic-poster vibe. Wide tracking on small caps.
- **Body — Open Sans** (400 / 600). Friendly, highly legible at small sizes — Elementor's default and the live site's choice.
- **Numerals — `font-feature-settings: "tnum"`** on all data displays so percentages, counts, and table figures align.
- Headlines run **large and confident**; body sits at a comfortable 16–18px with generous 1.6 line-height. Articles use **drop-cap-free** opening paragraphs (no decorative tropes).

### Backgrounds
Mostly **flat warm neutrals**. Two motifs we *do* allow:
1. **Paper-grain texture** — a very subtle SVG noise tile on hero / publication-shelf sections. Adds warmth without breaking flatness.
2. **Saguaro-silhouette line motif** — a single repeating horizon-line illustration used as a decorative footer band or section divider. Hand-drawn feel, single-color, 1.5px stroke.

**No** purple gradients. **No** bluish-tech aesthetic. **No** stock-photo people-pointing-at-laptops. Photography (when used) is documentary-style: real streets of Hermosillo, real meetings, warm-balanced (golden hour leaning).

### Layout
- Wide containers (1180px max), generous side padding on mobile (24px), heavier top/bottom rhythm between sections (96–128px desktop, 64px mobile).
- **8-point spacing scale**: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128.
- Asymmetric layouts welcomed: hero is text-left + image-right at ~55/45, not centered.
- Article cards in a **3-up grid** on desktop, **1-up stacked** on mobile.

### Corner radii
- **Cards:** `12px` — friendly without being soft.
- **Buttons:** `6px` — assertive, near-rectangular.
- **Images in cards:** `12px 12px 0 0` (top corners only — bottom is flush with card border).
- **Pills / tags:** `999px`.

### Shadows
A two-level system. Both warm-tinted (brown in the alpha channel, not pure black).
- **`shadow-sm`** — `0 1px 2px rgba(60, 57, 54, 0.08)`. For cards at rest.
- **`shadow-md`** — `0 8px 24px rgba(60, 57, 54, 0.10)`. For cards on hover, dropdown menus.
- No big drop-shadows. No glow effects.

### Borders
Hairline only — `1px solid rgba(60, 57, 54, 0.10)`. Borders are used to *separate*, not to *decorate*. No colored left-borders on cards.

### Animation
Restrained. The brand reads as institutional — animations should feel like the gentle settle of paper.
- **Hover transitions:** 150ms `ease-out` on color/opacity, 200ms on transform.
- **Page transitions:** none / native browser only.
- **Hovers:**
  - Buttons darken ~8% (`color-mix(in oklab, #ca752d, black 8%)`) — they do **not** lift, shrink, or change radius.
  - Links underline on hover (offset 3px, terracotta).
  - Cards raise `shadow-sm → shadow-md` and translate `translateY(-2px)`.
- **Press states:** `translateY(0)` + `filter: brightness(0.96)`. No scale-down.
- No bounces, no springs, no parallax, no auto-playing animations.

### Transparency & blur
Almost never. The aesthetic is **flat, opaque, printed**. The only allowed translucency:
- A 60% white-on-image scrim for hero photography when text overlays imagery (rarely).
- Modal backdrops use `rgba(60, 57, 54, 0.6)` — no `backdrop-filter: blur`.

### Imagery color vibe
Warm-balanced. Documentary, not lifestyle. If you must apply a treatment, a very mild warm filter (`saturate(1.05) contrast(1.02)` with a hint of `sepia(0.05)`) keeps everything in the same temperature family.

---

## ICONOGRAPHY

HCV's live site uses **Elementor's Font Awesome 5** for social icons (Facebook, Twitter, YouTube, Instagram) and a small number of inline SVGs from the WordPress theme. No bespoke icon set exists.

**Substitution flagged.** This system uses **[Lucide Icons](https://lucide.dev/)** via CDN as the default icon family because:
1. It matches the brand's flat-line aesthetic (1.5px stroke, no fills).
2. It's openly licensed (ISC).
3. It's CDN-available — `https://unpkg.com/lucide@latest`.

**Rules of use:**
- **Stroke icons only.** Never mix stroke + filled icons in the same surface.
- **Stroke width 1.75px** at 24px nominal size — slightly heavier than Lucide's default for better legibility in civic contexts.
- **Color:** Inherit `currentColor`. Default to `--fg-2` (muted); use `--brand-terracotta` only when the icon is a primary CTA partner (e.g., next to "Saber más →").
- **Sizing:** 16 / 20 / 24 / 32 — never odd numbers.
- **No emoji as icons.** Ever.
- **Unicode glyphs are fine for typographic marks only** — the `¿…?` of the brand name, the `→` of "Saber más", the `©` of the footer.

**Social icons** stay as Font Awesome brand-marks (Facebook, X/Twitter, YouTube, Instagram) since they're trademarks and Lucide's are line-only / generic.

---

## How to use this system

1. Read this README.
2. Drop `colors_and_type.css` into your `<head>`.
3. Pick components from `ui_kits/website/` — they're self-contained JSX with Tailwind-like inline classes you can lift or restyle.
4. When in doubt, **earthier is better.** Add warmth before you add chrome.

For agents: see `SKILL.md`.
