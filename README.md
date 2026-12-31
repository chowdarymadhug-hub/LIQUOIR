# LIQUOIR flagship static website

## Run locally

Open `index.html` in any modern browser, or upload the complete folder to a static host. The pages, images, icons and fonts are locally hosted. No package installation or build step is required.

## Design direction and reference analysis

| Reference | Strengths applied |
| --- | --- |
| [Diageo](https://www.diageo.com/en) | Structured corporate navigation, category organization, editorial photography and responsible-drinking information. |
| [Kingfisher Drinks](https://kingfisherdrinks.com/brands/kingfisher/) | Product-led visuals, tasting profiles, specifications, heritage and ingredient storytelling. |
| [Radico Khaitan](https://radicokhaitan.com/brands/domestic/) | Warm copper tones, dark shelves, bottle-focused portfolio presentation and intuitive spirit categories. |
| [Heineken](https://www.heineken.com/global/en/home) | Cinematic brand campaigns, clear calls to action, strong brand identity and responsible enjoyment. |

All four public pages were reviewed. Desktop and mobile reference entry screens were inspected. Age and cookie screens limited visual access to portions of Diageo, Kingfisher and Heineken; their publicly available content was used to assess section hierarchy and product information.

LIQUOIR has its own forest-green, copper and warm-ivory visual system, with Cormorant Garamond display headings and Inter body typography. The visitor journey moves from the photographic hero to brand introduction, category browsing, product search, tasting detail, values, craftsmanship, journal, responsibility, FAQ, business information and the final portfolio CTA.

## Project structure

- `index.html` — flagship homepage.
- `collection-guide.html` — printable concept portfolio.
- `journal.html` — static editorial stories.
- `site-information.html` — factual website privacy, terms and age-awareness information for the demonstration.
- `css/style.css` — shared visual system and component styles.
- `css/responsive.css` — responsive breakpoints, reduced motion and print adjustments.
- `css/motion.css` — scale presets, layered hero, scroll-driven image zoom, pinned editorial scene, product transitions and reduced-motion overrides.
- `css/frames.css` — copper border tokens, SVG line drawing, section separators, product outlines, image frames and focus styles.
- `js/main.js` — navigation, active anchor indication, search overlay, category filtering, product details and expression switching, scroll-linked motion and printing.
- `assets/images/` — original optimized WebP photography arranged by hero, products, category imagery and editorial content.
- `assets/fonts/` — locally hosted Google Fonts, with license files.
- `assets/icons/` — Lucide SVGs with the included project license.

## Content and launch readiness

Whisky, gin and vodka are represented by explicitly identified fictional sample expressions. Specifications are illustrative, and origin statements have been omitted until verified. No real products, history, awards, testimonials, business statistics, legal compliance, contact addresses or social media accounts are asserted. The website contains category-specific education, age awareness and readable static information pages. Browser-side filters and search do not submit customer data.

Before public commercial deployment, replace sample content and legal information with client-approved materials. Confirm the business domain, then set the canonical URL and absolute Open Graph URL using the comment in the homepage head. Add verified contact and social information only when supplied. The project has no checkout, ordering, authentication, backend or API integration.

## Asset provenance

The hero, independently composited transparent bottle foreground and atmospheric background, concept bottle photography, distillery and editorial photography are original generated assets for this concept, compressed into WebP. Category images are crops of the editorial images. Cormorant Garamond and Inter were sourced from Google Fonts, and the interface icons were sourced from Lucide.

## Testing

The source uses semantic HTML, local assets, keyboard-accessible native dialogs, responsive navigation, accessible labels, visible focus states, native FAQ disclosures and reduced-motion handling. Browser test results are recorded in `TESTING.md`.


## Motion behavior
The desktop hero background settles from 1.25× to 1×; the foreground starts at 0.65× and the headline at 0.85×. One requestAnimationFrame scroll coordinator updates independently scaled layers, product and editorial image transforms, and a single CSS-sticky storytelling scene. Intersection Observer limits continuous calculations and will-change to images near the viewport. Mobile retains smaller-scale transformations and an ordinary non-pinned editorial section. Reduced-motion users receive immediately visible content without transforms. No animation libraries are loaded. The animated SVG hero frame, copper section rules, and product outlines stay independent of scaled photography. On desktop, the background settles and gently zooms inward after the opening. The separate full-screen editorial image is original generated photography; its scroll zoom progresses inside a clipped sticky frame. Small screens use a low-cost green lighting plate behind the animated bottles.




