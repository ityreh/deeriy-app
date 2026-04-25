# Handoff: DeerIY Webshop

## Overview
DeerIY is a small-scale e-commerce site for self-sewn clothing (baby, kids, adults) plus made-to-measure custom orders. The shop's owner is one person, "Mira", who sews every piece by hand in Brandenburg. The aesthetic is **cozy / handmade / craft-paper** — warm off-white background, deep ink foreground, muted moss + terracotta accents, dotted-line "stitch" dividers, and Fraunces (display) + Inter (UI) + Caveat (handwritten accents) typography.

The site supports **EN/DE** language toggle and includes a unique **Custom Builder** — a configurator where a customer picks a sewing pattern, selects a size, and chooses a fabric per *zone* (e.g. a christening gown has 4 zones: skirt, bodice, trim, lining; a tunic has 1).

## About the Design Files
The files in this bundle are **design references created in HTML/JSX (React + Babel)**. They are prototypes showing the intended look and behavior, not production code to copy directly.

The implementation target for this project is **Angular 17+ (standalone components) with Angular Material + Tailwind CSS**. The task is to **recreate these designs in an Angular codebase** following Angular's idioms (signals, standalone components, `@if/@for` control flow, `MatStepper`, `MatSidenav`, etc.) — not to port the JSX line-for-line.

## Fidelity
**High-fidelity.** The mocks define final colors, typography, spacing, copy, and interactions. The developer should recreate the UI pixel-perfectly using Angular Material components themed to match the DeerIY palette, with Tailwind for layout.

## Tech stack
- **Framework**: Angular 17+ standalone components, signals for state
- **Component library**: Angular Material (theme overridden with DeerIY tokens)
- **Styling**: Tailwind CSS for layout, SCSS for theme & shared design-system classes
- **i18n**: `@ngx-translate/core`
- **Routing**: built-in Angular Router with `loadComponent` lazy routes

## Screens / Views

### 1. Home (`/`)
**Purpose**: Brand introduction, drive to shop and custom builder.

**Layout** (max-width 1280, 32px gutters):
- Hero: 2-column grid (1.1fr / 1fr), 64px gap, ~64px top padding. Left = eyebrow + display headline + lede + 2 CTAs + stitch divider + trust row (organic / hand-sewn / EU shipping). Right = full-bleed placeholder with rotated handwritten note overlay (bottom-right).
- Featured products: section header (eyebrow + h2 + "see all" ghost button) + 4-column product grid.
- Categories: 4-column grid of category tiles with 3:4 placeholder, name, count.
- Story strip: 2-column 1.2fr/1fr — image left, text right.
- Custom CTA card: dashed-border craft card with eyebrow, h2, lede, primary button.

**Key copy** (EN): "Heirloom *for the small ones*, and you." / "Slow-stitched clothing in organic linens, soft cottons, and reclaimed wools."

### 2. PLP — Category listing (`/shop` or `/shop?cat=baby`)
**Purpose**: Browse and filter products.

**Layout**: 240px filter sidebar + product grid (3-col grid view OR list view).
- **Filters**: category radio, size multi-select (chip swatches), color multi-select (color dots), fabric checkboxes
- **Top bar**: result count, MatSelect sort (newest / price asc / price desc), grid/list toggle

### 3. PDP — Product detail (`/shop/:slug`)
**Purpose**: Product info, variant selection, add to cart.

**Layout**: 1.1fr / 1fr 2-column grid.
- **Left**: 80px thumbnails column + main image with hover-zoom (cursor follows, magnifier square appears)
- **Right**: tags row, title, fabric/SKU mono line, price, color swatches, size chips with size-guide link, qty stepper + add-to-cart pill (full width) + heart icon-btn, shipping/cert row, tabs (Details / Care / Who made it)

### 4. Cart Drawer (overlay)
**Purpose**: Inline cart review, navigate to checkout.

**Layout**: 440px right-side `MatSidenav`, slides in over backdrop.
- Header: title, item count, close icon
- Body: scrollable list of cart items (80px thumb / details / price columns) with qty steppers and remove link
- Footer (sticky): subtotal + shipping placeholder, stitch divider, full-width primary checkout button

### 5. Checkout (`/checkout`)
**Purpose**: 4-step purchase flow.

**Layout**: 1.4fr / 1fr 2-column. Left = stepper content (`MatStepper`), Right = sticky order summary card (paper-2 bg, dashed border).

**Steps**: Address → Shipping (3 radio cards: standard/express/pickup) → Payment (4 radio cards: card/Klarna/PayPal/SEPA, with card form) → Confirmation (large green check + thank-you note in Caveat script).

### 6. Account (`/account`)
**Purpose**: Order history and account settings.

**Layout**: 240px side-nav + content area.
- Side nav: Orders / Addresses / Wishlist / Custom orders / Settings / Sign out
- Orders tab: list of order rows (80px thumb / order # + date + items / status tag / total + view link)

### 7. About / Studio Story (`/about`)
**Purpose**: Brand storytelling.

**Layout**:
- Big editorial intro (max-width 720, eyebrow + 64px display headline + lede)
- 5-tile bento grid (one tall left, three small, one wide bottom)
- 3-column values strip (Fabric / Pace / Promise) with eyebrow + h3 + body
- Centered handwritten signoff in Caveat script

### 8. Custom Builder (`/custom`) ⭐
**Purpose**: Build a made-to-measure piece by selecting pattern → size → fabric per zone.

**Three states**:

**8a. Pattern picker (initial)**: 3-column grid of pattern cards. Each card = SVG illustration + zone-count tag + name + blurb + size range mono + "from €X" price. Clicking sets the pattern and advances to the configurator.

**8b. Configurator**: 1.1fr / 1fr 2-column grid.
- **Left (sticky)**: Live preview — paper-2 4:5 card with the pattern's SVG drawn at 70% width. Zone hotspots (numbered colored circles) along the top — clicking one focuses that zone in the configurator. Below the preview: chip row showing each zone + currently chosen fabric (color dot + zone name + fabric name).
- **Right**: title + blurb, **Size** chip row (with "+ made-to-measure" dashed swatch), stitch divider, **Fabric** section. If pattern has multiple zones, shows zone tabs (number + color dot + zone name); fabric grid (2 cols) shows each fabric with a 36×36 textured swatch (diagonal stripes / dots / weave / stripe pattern based on `swatch` field), name, blurb, price delta. Notes textarea, then sticky black summary bar with running total + "Add to basket".

**8c. Confirmation**: After add-to-basket, large green check + "Added to your basket" headline + 3–4 week delivery note + "Checkout" / "Build another" buttons.

### 9. Custom Request (`/custom/request`)
**Purpose**: Free-form contact form for pieces that don't fit the builder.

**Layout**: 1fr / 1.2fr 2-col. Left = sticky intro + placeholder. Right = card with: kind chips, deadline input, fabric input, big notes textarea, inspiration input, send button. After submit: thank-you screen with Caveat signoff "— Mira".

## Interactions & Behavior

### Navigation
- Header brand click → home
- Header nav: Home / Shop / Custom Orders / Story; active state = dashed-moss underline below
- Account icon → /account; bag icon → opens cart drawer
- EN/DE pill toggles language globally

### Cart
- Add-to-cart: appends or merges (matched by `id + size + color`), opens drawer, fires toast "Added to basket" (auto-hide 2.2s)
- Drawer qty stepper: ± buttons, min 1
- Empty cart shows centered illustration

### PDP zoom
- Mousemove on main image: track cursor X/Y as % of bounding rect, render 140×140 magnifier square at that position. Hide on mouseleave.

### Builder
- Selecting a pattern initializes `zoneFabrics` map (round-robin from FABRICS list) and sets `activeZone` to the first zone
- Clicking a zone tab OR a numbered hotspot in preview → sets `activeZone`
- Clicking a fabric in the grid → updates `zoneFabrics[activeZone]` and the preview re-renders with new colors
- Total = `pattern.basePrice + sum(fabric.price for each zone)` (recompute on every change — use `computed()`)
- Submit: build a `CartItem` with name `Custom · <pattern>`, color = comma-joined fabric names, price = total

### Animations
- Page transition: 0.3s opacity + 6px translateY fade-in on route change
- Drawer: 0.32s `cubic-bezier(0.4, 0, 0.2, 1)` translateX
- Toast: 0.3s slide up from bottom
- Buttons: 0.15s scale(0.98) on active

## State Management

Use Angular signals throughout. Key services:

```ts
// CartService
items: WritableSignal<CartItem[]>
count: Signal<number>
subtotal: Signal<number>
add(item), updateQty(item, delta), remove(item), clear()

// LangService
current: WritableSignal<'en' | 'de'>
toggle()

// (per-component local state)
BuilderComponent:
  pattern, size, zoneFabrics, activeZone, notes, submitted
PdpComponent:
  imgIdx, size, color, qty, tab, zoom
PlpComponent:
  cat, sort, view, sizeFilter, colorFilter
```

## Design Tokens

### Colors (CSS custom properties)
```css
--paper:        #FAF6F0    /* primary background */
--paper-2:      #F2EBDF    /* card / sidebar bg */
--paper-3:      #E8DFCD    /* deeper craft tone */
--ink:          #2B2A26    /* primary foreground */
--ink-2:        #4A463E    /* body copy */
--ink-3:        #7A7468    /* muted / mono */
--moss:         oklch(0.55 0.06 145)   /* primary accent */
--moss-soft:    oklch(0.88 0.03 145)
--terracotta:   oklch(0.62 0.10 45)    /* warm accent */
--terracotta-soft: oklch(0.92 0.04 45)
--line:         #D9CFB9    /* dashed dividers */
--line-soft:    #E8DFCD
```

### Alternate palettes (Tweaks panel)
- **Linen fog**: paper #F4F4F1, paper-2 #E8E8E2, ink #1F2024, line #C9C9C0
- **Forest sage**: paper #F1EFE6, paper-2 #E1E5D5, ink #1F2820, line #B5BDA3

### Typography
- **Display**: `Fraunces` 400/500, optical sizing, italics with `ss01`. Used for h1–h3, brand wordmark, product names.
- **UI**: `Inter` 400/500/600, base 15px / line-height 1.5
- **Mono**: `JetBrains Mono` 400/500 (used for eyebrows, SKUs, "stitched" small notes — 11px, letter-spacing 0.04–0.1em, often uppercase)
- **Script**: `Caveat` 500/600 (handwritten signoffs, "Mira", small kraft-paper notes)

### Type scale (display)
- Hero: `clamp(48px, 6vw, 76px)`, line-height 1.02, tracking -0.02em
- Page H1: 56px, weight 400
- Section H2: 32px, weight 500
- Card name: 17–22px

### Spacing & radius
- Container: max-width 1280, 32px horizontal padding
- Section gap: 96px between major sections
- Card padding: 20–32px
- Radii: `--radius-sm: 6px`, `--radius: 12px`, `--radius-lg: 20px`, pills: 999px

### Shadows / dividers
- Drawer shadow: `-8px 0 32px rgba(43,42,38,0.12)`
- Stitch divider: `border-top: 1.5px dashed var(--line)` (a small global class `.stitch`)
- Cards: 1px solid `--line-soft` OR 1.5px dashed `--line` for "kraft" cards

### Placeholders
Striped diagonal placeholder is a brand element — keep it.
```css
background: repeating-linear-gradient(135deg, var(--paper-2) 0 14px, var(--paper-3) 14px 28px);
```
Inside: `<span class="ph-label">` mono caption (11px, uppercase, paper bg, line-soft border).

### Body texture
Two fine radial-dot patterns layered over `--paper`:
```css
background-image:
  radial-gradient(rgba(120,100,60,0.04) 1px, transparent 1px),
  radial-gradient(rgba(120,100,60,0.03) 1px, transparent 1px);
background-size: 24px 24px, 13px 13px;
background-position: 0 0, 6px 7px;
```

## Material → DeerIY component map

| DeerIY element | Angular Material |
|---|---|
| Cart drawer | `MatSidenav position="end"`, mode=over |
| Checkout stepper | `MatStepper [linear]="true"` (custom labels) |
| Sort dropdown | `MatSelect` |
| Filter checkboxes | `MatCheckbox` |
| Variant chips (size, color, kind) | `MatButtonToggleGroup` (single) — restyled |
| Toast | `MatSnackBar` (paper bg, ink fg, moss check icon) |
| Quantity stepper | Custom — Material has none |
| Tabs (PDP, builder zones) | `MatTabGroup` OR `MatButtonToggleGroup` |
| Form inputs | `MatFormField appearance="outline"` + `MatInput` |
| Radio cards (shipping/payment) | `MatRadioGroup` with custom card label template |

Override Material's primary palette with `--ink` and accent with `--moss`. Border radii on form fields → 12px. Pill buttons override `mat-button` corner radius to 999px.

## i18n strategy

Move `data.jsx` → `assets/i18n/en.json` + `de.json`. Keys mirror the `COPY` object structure (`nav.home`, `hero.title_a`, `sections.featured.title`, etc.). Use the `translate` pipe in templates and `TranslateService.use('de')` from the LangService.

## Files in this bundle

The HTML/JSX prototype files are organized as follows:

- `Deeriy Webshop.html` — entry point, loads all the JSX scripts via Babel
- `styles.css` — all design tokens, shared classes, page styles
- `data.jsx` — copy strings (EN + DE) and product mock data
- `components/builder-data.jsx` — patterns + fabrics with SVG illustrations and zones
- `components/shared.jsx` — `Icon` (inline SVG icons), `Wordmark`, `Placeholder`, `Stitch`, `Toast`
- `components/shell.jsx` — `Header`, `Footer`, `CartDrawer`
- `components/home.jsx` — `HomePage`, `ProductCard`
- `components/plp.jsx` — `PLP` (category listing with filters/sort/view)
- `components/pdp.jsx` — `PDP` (gallery, zoom, variants, tabs, add-to-cart)
- `components/pages.jsx` — `Checkout`, `Account`, `About`, `Custom` (free-form request form)
- `components/builder.jsx` — `Builder` (pattern picker → configurator → confirmation)
- `app.jsx` — root component, route switch, cart state, palette/density tweaks

## Recommended port order

1. **Theme + tokens + shared styles** (`styles.scss` + Material theme override)
2. **Layout shell** — Header, Footer, Cart drawer (CartService backing)
3. **Home** (read-only, simplest)
4. **PLP + PDP** (data flow, variant state)
5. **Builder** (most complex — signals + computed total)
6. **Checkout** (`MatStepper`)
7. **Account, About, Custom Request** (mostly static)
8. **i18n** wired through every component

## Notes for the implementer

- The hand-drawn SVG illustrations in `builder-data.jsx` are intentionally simple flat-line drawings. They are colorable per zone via the `illu(zoneColors)` function returning an SVG group. In Angular, sanitize via `DomSanitizer.bypassSecurityTrustHtml` and bind with `[innerHTML]`.
- Placeholder striped boxes are brand elements — keep them in the production app until real photography is added. They give the site its handmade catalog feel.
- The "stitch" dashed-line dividers are a small but important brand element. Use them generously between sections of forms, between cart items, in footers.
- Caveat (script) is reserved for moments that should feel like a handwritten note — never for UI labels. Use sparingly.
