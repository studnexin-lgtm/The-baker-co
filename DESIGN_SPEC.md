# Design Specification Blueprint — The Baker & Co

Derived from live browser & stylesheet inspection of `https://www.thedood.co.uk/` and adapted for **The Baker & Co** (OP Raman Rd, opposite Dr. Balraj Clinic, Eranhipalam, Kozhikode, Kerala).

## 1. Layout & Structural System
- **Max-widths**: `container-large` (`80rem` / `1280px`), `container-medium` (`64rem` / `1024px`), `container-small` (`48rem` / `768px` editorial prose measure).
- **Spacing scale**: `0.25rem`, `0.5rem`, `1rem`, `1.5rem`, `2rem`, `3rem`, `4rem`, `5rem`, `6rem`, `7rem`, `10rem`.
- **Header & Navigation**:
  - Desktop: Overlaid transparent single-row navigation inside the top of the hero (`padding-top: 48px`, `height: 59px`) with wordmark/crest, uppercase tracked single-line nav links (`letter-spacing: 1.6px`), and a notched-edge hairline `Order Online` CTA button. A compact solid obsidian header bar reveals smoothly after scrolling past the hero for quick navigation.
  - Mobile (`<= 991px`): Left compact notched `Order` button, centered crest emblem, right hamburger drawer trigger.
- **Section Order**:
  1. Top geometric diamond trim + full-viewport terracotta hero (`100vh`) + bottom geometric diamond trim
  2. Editorial Story band (`#F5F1EA` speckled cream craft paper) with bottom animated silhouette procession marquee
  3. Order Online & Celebration Cakes band (`#0B0A09` speckled dark craft paper) with gull-wing hairline divider
  4. Full-bleed edge-to-edge Gallery & Short Reels carousel (`16:9`, curved arrows, bottom pagination dots)
  5. Signature Pastries menu highlights (`#F5F1EA` speckled cream paper framed by scattered `#B75017` mosaic tile clusters)
  6. Opening Hours & Eranhipalam Location Map band (split 2-column balanced layout)
  7. 3-column symmetric dark speckled Footer (`Find Us`, `Get the Latest` newsletter form, `Let's Be Social`)

## 2. Typography
- **Display & Editorial Serif**: `Cormorant Garamond` (Google Fonts) — maps to `Big Moore` (spaced uppercase section headings `26px`, `letter-spacing: 0.25em`, `line-height: 1.2`) and `Milonguita` (lyrical italic display headings `36px–48px`, `line-height: 1.15`).
- **Body & Interface Sans**: `DM Sans` (Google Fonts) — closest free match to `Degular` (`17px–18px` body, `line-height: 1.5`, `letter-spacing: 0.04em–0.08em`; uppercase nav links `14px–15px`, weight `600`, `letter-spacing: 0.12em`; footer copy `14px`).
- **Numerals**: Tabular figures (`tabular-nums`) for all INR prices, hours, and Google review metrics.

## 3. Color Palette
- **Primary Terracotta / Burnt Sienna**: `#B75017` (deep linework `#7D330B`, hover `#D16224`)
- **Warm Cream Craft Paper**: `#F5F1EA`
- **Warm Sand / Parchment**: `#EEDEC1`
- **Limestone Beige Surface**: `#E9E7DE`
- **Obsidian Dark Craft Paper**: `#0B0A09` / `#000000`
- **Text Ink**: `#141210` on light paper, `#FFFFFF` / `#F5F1EA` on dark & terracotta, muted `#5C5349` (light) / `#C8BEB1` (dark)
- **Form Feedback**: Success `#027A48`, Error `#B42318`

## 4. Imagery Style
- Sharp architectural edges (`border-radius: 0px`), warm directional spotlighting, beige/sand travertine & plaster tones matching The Baker & Co's Eranhipalam cafe.
- `16:9` full-bleed gallery frames and `4:3` uniform pastry cards with subtle dark gradient scrims only behind overlaid captions/controls.
- Local image assets stored under `/public/images/` and imported cleanly for static deployment compatibility (Vercel / GitHub Pages).

## 5. Animations & Interactions
- **Hero Load Sequence**: Staggered fade + subtle upward settle (`700ms`, `cubic-bezier(0.16, 1, 0.3, 1)`) and gentle scroll-cue bounce.
- **Scroll Reveals**: `whileInView` (`once: true`) fade-rise on headings, prose, and menu cards (`600ms`).
- **Silhouette Marquee**: Seamless horizontal CSS keyframe loop (`38s linear infinite`), paused on hover and disabled under `prefers-reduced-motion`.
- **Hover Transitions**: `200ms–300ms` ease-in-out on notched buttons, star-flanked inline links, and `500ms` subtle image scale on pastry cards.

## 6. Responsive Breakpoints
- `>= 1280px` / `1440px`: Full desktop navigation, 3-column pastry showcase, 3-column footer.
- `<= 991px`: Mobile header bar (`Order` + Crest + Hamburger), 2-column pastry grid.
- `<= 767px` & `<= 479px`: Single-column stacks, `clamp()` display typography, `>= 44px` tap targets, zero horizontal overflow.
