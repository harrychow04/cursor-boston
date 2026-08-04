# Design & Brand Guidelines

This document defines the Cursor Boston visual identity and UI conventions: brand assets, logo usage, color, typography, dark mode, voice, and accessibility. For legal questions about using the name or logo (permitted uses, forks, merchandise), see the [Trademark Policy](.github/TRADEMARK.md).

## Brand Assets

| Asset | Path | Use |
|-------|------|-----|
| Primary logo | `public/cursor-boston-logo.png` | The canonical mark, rendered via `components/Logo.tsx` and used in the README. |
| Vector logo | `public/logo.svg` | Vector source for print or scaling needs. |
| Legacy logo | `public/cursor-boston-logo.jpeg` | Legacy format — avoid in new work; prefer the PNG or SVG. |
| Social cards | `app/opengraph-image.png`, `app/twitter-image.png` | Open Graph / Twitter preview images, wired up in `app/layout.tsx` metadata. |
| Partner/event assets | `public/gauntlet-logo.png`, `public/luma-qr.png` | Partner and event material — not part of the Cursor Boston brand. |

## Logo

### Logo size scale

Use these canonical sizes for the Cursor Boston brand logo (`/cursor-boston-logo.png`) so the site stays consistent.

| Context | Size (px) | Tailwind | Use |
|--------|-----------|----------|-----|
| **Header / Footer** | 44–48 | `w-11 h-11` (44px) or `w-12 h-12` (48px) | Nav bar and footer brand link. Minimum 44×44px clickable area (WCAG touch target). |
| **Page hero (secondary)** | 96–112 | `w-24 h-24` (96px) or `w-28 h-28` (112px) | About, about-cursor, and other non-homepage heroes. |
| **Homepage hero** | 160 base, 192 md+ | `w-40 h-40 md:w-48 md:h-48` | Main hero on the homepage only. |

### Implementation

- Use the shared `Logo` component in `components/Logo.tsx` with size prop `header` | `footer` | `hero` | `heroHome`.
- All logo links (header, footer) must have a minimum 44×44px touch target: use `min-h-[44px] min-w-[44px]` or padding so the interactive area meets WCAG 2.1.
- Prefer Next.js `Image` without `unoptimized` where the asset works with the image optimizer.

For do's and don'ts on modifying or placing the logo (no distortion, no effects, clear space, contrast), follow the [Trademark Policy's Logo Usage Guidelines](.github/TRADEMARK.md#logo-usage-guidelines).

## Color

Cursor Boston's palette is deliberately minimal: black and white theme tokens, Tailwind's `neutral` scale for structure, and a small set of semantic accents.

### Theme tokens

Defined in `app/globals.css` and exposed through `tailwind.config.ts` as `bg-background` / `text-foreground`:

| Token | Light | Dark |
|-------|-------|------|
| `--background` | `#ffffff` | `#000000` |
| `--foreground` | `#000000` | `#ffffff` |

### Neutral scale conventions

| Role | Classes |
|------|---------|
| Secondary / muted text | `text-neutral-600 dark:text-neutral-400` |
| Borders | `border-neutral-200 dark:border-neutral-800` |
| Cards / raised surfaces | `bg-white dark:bg-neutral-900` |
| Alternate page sections | `bg-neutral-100 dark:bg-neutral-950` |

### Accent semantics

| Color | Meaning |
|-------|---------|
| `emerald-600` hover `emerald-500` | Primary CTA buttons; `emerald-400` for success text on dark surfaces |
| `amber-400` / `amber-500` | Pending / warning states |
| `red-400` / `red-500` | Errors and destructive actions |
| `#5865F2` hover `#4752C4` | Discord's brand color — Discord-related buttons only |

Accents carry meaning; don't use them decoratively.

### Browser chrome (from `app/globals.css`)

- Text selection: `rgba(0, 0, 0, 0.1)` light / `rgba(255, 255, 255, 0.2)` dark.
- Scrollbar: track `#f5f5f5` / `#0a0a0a`, thumb `#d4d4d4` / `#333333`, thumb hover `#a3a3a3` / `#444444` (hidden on mobile).
- Focus: `2px solid` outline in `#000000` light / `#ffffff` dark with `2px` offset on `:focus-visible`.

## Typography

- **Font**: the platform system sans stack (Tailwind's default `font-sans`) — no webfont, by design. Body text is `antialiased` with `font-feature-settings: "rlig" 1, "calt" 1` for ligatures.
- **Heading scale** (as used on the About page and site-wide):

| Element | Classes |
|---------|---------|
| Page title (h1) | `text-4xl md:text-5xl font-bold` |
| Section heading (h2) | `text-2xl md:text-3xl font-bold` |
| Lead paragraph | `text-xl` |
| Body prose | `text-lg` |
| Secondary text | `text-neutral-600 dark:text-neutral-400` |

- **Mobile inputs**: `input`, `select`, and `textarea` are forced to 16px on screens ≤ 768px to prevent iOS zoom-on-focus (see `app/globals.css`).

## Dark Mode

- Strategy: `darkMode: "class"` in Tailwind, toggled by `next-themes` with `defaultTheme="system"`.
- **Every new surface needs a `dark:` variant.** The theme tokens invert automatically, but neutral-scale utilities do not.
- Transition split (intentional, documented in `app/globals.css`): section and layout backgrounds use `duration-300` for smooth theme changes, while interactive elements (`a`, `button`) use a snappy `0.15s ease` for hover feedback. Keep this split.

## Voice & Tone

Drawn from the site's existing copy — match it when writing anything public:

- **Friendly and local.** "Right here in Beantown." "Made with ❤️ in Boston."
- **Builder-first.** "Built by builders, for builders." Lead with what people can ship, not abstractions.
- **Inclusive of all levels.** "Whether you're deep into your daily Cursor flow or just getting started with AI-assisted coding, our events are for you."
- **Plain sentences.** Short, direct, concrete. Emoji are used sparingly as section markers (see README and ACTIVE_ISSUES), not scattered through prose.
- **Naming.** Always "Cursor Boston" in full — never "CB" or other abbreviations.
- **Independence disclaimer.** "Cursor" is a trademark of Anysphere, Inc.; Cursor Boston is an independent community project. Public-facing material should not imply official affiliation — see the [Trademark Policy](.github/TRADEMARK.md#third-party-trademarks).

## Accessibility

WCAG 2.1 AA is the floor, not the ceiling:

- **Contrast**: normal text needs at least 4.5:1. In practice: use `neutral-400`, not `neutral-500`, for muted text and placeholders on dark `neutral-800`/`neutral-900` surfaces (`neutral-500` fails AA there).
- **Touch targets**: minimum 44×44px for interactive elements; `app/globals.css` enforces `min-height: 44px` on links and buttons at mobile widths.
- **Focus**: keep the visible `:focus-visible` outline (2px, offset 2px) working on any new interactive element — never `outline: none` without a replacement.
- **Skip link**: `app/layout.tsx` includes a skip-to-content link; keep it functional when changing the layout.
- Open accessibility audits are tracked in [ACTIVE_ISSUES.md](ACTIVE_ISSUES.md).
