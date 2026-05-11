# Hermosillo ¿Cómo Vamos? — Website UI Kit

A hi-fi recreation of `hermosillocomovamos.org`. The live site is built in WordPress + Elementor, so these are **visual recreations** — not actual production components.

## What's here

- `index.html` — interactive marketing-page assembly (nav → hero → mission → articles → publications → footer).
- `Nav.jsx` — top contact bar + main horizontal nav with logo lockup.
- `Hero.jsx` — split mission hero with desert horizon motif.
- `MissionBlock.jsx` — two-up "Modelo de Incidencia" + "Quiénes somos" sections.
- `ArticleGrid.jsx` — 4-up article preview grid with category eyebrow + author.
- `PublicationShelf.jsx` — bookcover-style PDF report shelf.
- `Footer.jsx` — dark warm-charcoal footer with sitemap, contact, social.
- `Button.jsx`, `Pill.jsx` — small primitives.

## Click-through behavior

The page is mostly static but the **Suscríbete** button opens a modal newsletter sheet (replicating the live site's MailChimp popup). Article cards are hover-active. Nav reveals the `#sidr` mobile drawer.

## Caveats

- Article thumbnails are color-block placeholders (the live site uses photo thumbs uploaded per post; we don't have rights to copy those).
- Hero illustration uses our `assets/pattern-saguaro.svg` motif instead of the live site's Elementor image widget.
- Social-icon glyphs are inline SVG approximations of Font Awesome brand-marks.
