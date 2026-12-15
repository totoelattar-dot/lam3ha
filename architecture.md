# لمعها Car Care — Architecture & Design

## Architecture
Static, dependency-free HTML/CSS/JavaScript single-page website served from `public/`. The same `public/` folder is GitHub Pages-ready. No server, database, or customer-data persistence: booking composes a WhatsApp message in the visitor's browser. The hero visual is a public managed-storage asset.

## Design
Three candidate styles: cinematic automotive editorial (0.06), polished luxury catalogue (0.04), modern workshop minimalism (0.03). Chosen: cinematic automotive editorial.
- **Design Movement:** Contemporary automotive editorial, translating premium detailing cues into a grounded local-service experience.
- **Core Principles:** Clarity before ornament; warm gold used as an accent; accessibility and mobile readability; credible service copy.
- **Color Philosophy:** Charcoal signals precision and clean finishes, parchment keeps service content approachable, gold signals careful workmanship.
- **Layout Paradigm:** Full-bleed image-led opening followed by alternating dark/light horizontal chapters and compact service modules.
- **Signature Elements:** Fine gold rules; numbered service labels; high-contrast automotive photography.
- **Interaction Philosophy:** Direct links and a low-friction WhatsApp booking form with clear handoff.
- **Animation:** Brief hover transitions and smooth anchor navigation; no heavy motion effects.
- **Typography:** Cairo for Arabic reading and display; Arial only for numeric phone details.
- **Brand Essence:** Professional car care for every vehicle in Belqas; refined, trustworthy, attentive.
- **Brand Voice:** Confident, local, helpful. Example: “سيارتك تستحق الأفضل.” / “فخامة الخدمة مش نوع العربية.”
- **Wordmark & Logo:** Typographic placeholder for the supplied brand name with a simple gold-line monogram; replace with official logo when supplied.
- **Signature Brand Color:** Warm metallic gold #D6AD55.

## GitHub Pages
The Pages deploy source is the checked-in `docs/` directory on `main`, kept synchronized with `public/`. Site-local assets use relative paths for the project subpath. Pages URL: `https://totoelattar-dot.github.io/lam3ha/`.
