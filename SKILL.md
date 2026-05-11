---
name: hcv-design
description: Use this skill to generate well-branded interfaces and assets for Hermosillo ¿Cómo Vamos? (HCV), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

Key files:
- `README.md` — full design system: voice, visual foundations, iconography.
- `colors_and_type.css` — drop-in CSS variables and base element styles.
- `assets/` — logo, saguaro horizon motif, paper-grain texture.
- `ui_kits/website/` — JSX components recreating `hermosillocomovamos.org`.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc.), copy assets out and create static HTML files for the user to view. Lift components from `ui_kits/website/` and restyle as needed. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

**Critical brand rules to remember:**
- Spanish (Mexican), first-person plural ("Somos…", "Promovemos…").
- Always use **both** `¿` and `?` on questions — the brand is a question.
- No emoji, no exclamation points, no anglicisms.
- Palette: terracotta `#ca752d`, adobe yellow `#eaae3c`, warm charcoal `#3c3936`, bone `#f6f1ea`.
- Type: Montserrat (display) + Open Sans (body).
- Earthy, Sonoran-desert vibe. Flat, opaque, printed-feeling. No gradients (other than terracotta→yellow), no blur, no purples.
