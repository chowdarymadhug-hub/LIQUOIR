# LIQUOIR scale, depth and frame system — testing

## Responsive and functional checks

Chromium testing passed at the requested widths: 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 pixels.

Tests cover local asset loading, no horizontal page overflow, catalogue category selection and search, empty-state reset, product preview navigation, Escape dismissal, header search overlay, mobile navigation, FAQ interaction and reduced-motion behavior. Desktop and mobile compositions and the pinned editorial scene were visually inspected.

## Measured motion checks

| Behavior | Observed |
| --- | --- |
| Desktop hero background opening | 1.25×, settling at 1.00× before a gentle inward zoom |
| Product foreground opening | 0.65×, settling at 1.00× |
| Hero scroll exit (sample) | Background 0.959× and product 0.917× |
| Product scroll scale (sample) | 1.1187× to 1.0948× while scrolling |
| Product hover | 1.12× |
| Pinned editorial scroll scale (sample) | 1.072× to 1.2188× while stage remained at the 80 px header offset |
| Hero frame | SVG stroke draw completed at dash offset 0 with solid final outline |
| Card frame | Transparent fill, thin edges 100% × 1 px and 1 px × 100% on hover |
| Reduced motion | Hero animations and scroll transforms suppressed; editorial scene unpinned and static |

## Lighthouse results

Lighthouse 12.8.2, Chrome, simulated mobile throttling, local HTTP homepage audit:

| Category | Score |
| --- | ---: |
| Performance | 88 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

LCP 3.1 seconds, FCP 1.5 seconds, CLS 0, TBT 270 ms. These are lab measurements and can vary with device, network and actual hosting. Accessibility scoring is automated.

The mobile lighting plate simplifies expensive full-screen background motion while keeping the product entrance and copper frame. No animation libraries or scroll hijacking are used.

