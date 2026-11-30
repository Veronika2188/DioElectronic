# Styling Guide

## Tailwind CSS v4 Configuration

All Tailwind config is in `src/assets/styles/tailwind.css`:

### Theme Tokens

Defined in an `@theme inline` block, mapped to CSS variables from `CustomStyles.astro`:

| Token               | CSS Variable                              | Usage                            |
| ------------------- | ----------------------------------------- | -------------------------------- |
| `--color-primary`   | `--aw-color-primary`                      | `bg-primary`, `text-primary`     |
| `--color-secondary` | `--aw-color-secondary`                    | `bg-secondary`, `text-secondary` |
| `--color-accent`    | `--aw-color-accent`                       | `bg-accent`, `text-accent`       |
| `--color-heading`   | `--aw-color-text-heading`                 | `text-heading` (titles, hero h1) |
| `--color-default`   | `--aw-color-text-default`                 | `text-default`                   |
| `--color-muted`     | `--aw-color-text-muted`                   | `text-muted`                     |
| `--color-link`      | `--aw-color-link` (falls back to primary) | `text-link`, active header link  |

**`inline` is required, not cosmetic.** Without it Tailwind emits `.text-heading { color: var(--color-heading) }` and the alias `--color-heading: var(--aw-color-text-heading)` is resolved once on `:root`, so a nested `.dark` container (a dark band inside a light page) keeps the black/light-mode value — the headings and `text-default` body text stayed black on the dark band. With `inline` the utilities reference `var(--aw-color-*)` directly and resolve per element, the same way `@utility text-muted` already did. Fonts and animations stay in the plain `@theme` block.

### Custom Utilities

| Utility         | Purpose                                                                         |
| --------------- | ------------------------------------------------------------------------------- |
| `bg-page`       | Page background color                                                           |
| `bg-dark`       | Dark page background                                                            |
| `text-page`     | Legacy; `--aw-color-text-page` is not defined, so it inherits the parent colour |
| `btn`           | Base button: `rounded-md`, `type-body`, focus ring — no border                  |
| `btn-primary`   | The only blue CTA: hero button and contact-form submit                          |
| `btn-secondary` | Muted block CTA: soft `slate-100` fill, no border                               |
| `btn-tertiary`  | Quieter version of the same fill with a muted label (glass on dark bands)       |
| `btn-lg`        | Enlarges a CTA one type step: `type-lead` label, `py-4 px-8 md:px-10`           |

Buttons never carry a border — the shape comes from the fill alone. Blue is reserved for exactly two CTAs: the button on the hero and the submit in the contact form. Every CTA inside a section uses a muted neutral fill (`slate-100` on light sections, `white/5`–`white/10` on dark bands, `white/16` in the header over the hero).

### Type scale

The site uses exactly five text sizes. They live as `type-*` utilities in `tailwind.css` — use them instead of raw `text-*` size classes, so the scale stays in one place:

| Utility        | Size / line-height | Used for                                                |
| -------------- | ------------------ | ------------------------------------------------------- |
| `type-display` | 48 px / 1.1        | page H1 only                                            |
| `type-h2`      | 30 px / 1.2        | section headings                                        |
| `type-h3`      | 24 px / 1.3        | card titles, callout subheading                         |
| `type-lead`    | 20 px / 1.4        | subtitles, lead paragraphs, brand name                  |
| `type-body`    | 16 px / 1.5        | body copy, buttons, form labels and fields, nav, footer |

Sizes grow by an increasing ratio (16 → 20 ×1.25, 20 → 24 ×1.2, 24 → 30 ×1.25, 30 → 48 ×1.6) and line-height tightens as the type gets bigger: 150 % → 140 % → 130 % → 120 % → 110 %. Body text stays in the 140–150 % range recommended for reading, display type is tighter so multi-line headings keep their shape.

Text is left-aligned everywhere: justified text in narrow columns opens large gaps between words. Pair the utilities with the wrapping helpers instead — `text-balance` for headings (even line lengths) and `text-pretty` for paragraphs (no one-word last line).

Card titles are **not** height-reserved: a fixed two-line reserve leaves a full-line hole under one-line titles. Cards stretch to equal height through the grid, and a two-line title simply pushes its own description one line down.

### Accent (dark) bands

A section that interrupts the light rhythm is a dark band, not a black one: the background is `bg-slate-800` (`#1e293b`), applied through the `bg` slot so the whole strip is repainted:

```astro
<Features2 isDark classes={darkCard}>
  <SectionTint slot="bg" tone="dark" />
</Features2>
```

`isDark` still flips the text tokens to their dark counterparts; the tint only repaints the surface. Cards inside the band must be **lighter** than it — pass `classes.card` (it goes through `twMerge`, so it wins over the defaults):

```js
const darkCard = {
  container: 'min-h-[80vh] flex flex-col justify-center',
  card: 'dark:border-white/15 dark:bg-white/[0.07] transition dark:hover:border-primary/40 dark:hover:bg-white/[0.12]',
};
```

Colours on a dark band (verified against WCAG AA, minimum 4.5 : 1 for text):

| Element          | Class                                      | Contrast on `#1e293b` |
| ---------------- | ------------------------------------------ | --------------------- |
| Headings         | inherited (`dark` flips to near-white)     | 14.6 : 1              |
| Subtitles / body | `text-muted` under `.dark`                 | 9.4 : 1               |
| Stat labels      | `dark:text-slate-200` (not `-400`)         | 11.9 : 1              |
| Icons, accents   | `dark:text-blue-300` (brand blue is 3 : 1) | 8.1 : 1               |

Brand blue `text-primary` on a dark surface is the one combination that fails AA — always add `dark:text-blue-300` to icons and small accents inside dark bands.

Class-based: add/remove `.dark` on `<html>`. Registered as:

```css
@variant dark (&:where(.dark, .dark *));
```

Use `dark:` prefix on any utility: `dark:text-slate-300`, `dark:bg-slate-800`. Prefer the tokens above over hard-coded colours so `CustomStyles.astro` stays the single place to re-theme.

### Scroll Animations

Custom `intersect` variant for IntersectionObserver animations:

```html
<div class="intersect-once intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade"></div>
```

#### Anchor smooth scrolling

`src/components/common/AnchorScroll.astro` (mounted once in `PageLayout`) animates scrolling to sections: the hero arrow, menu items and CTAs that point at homepage sections. The click is caught in the **capture phase** and `preventDefault()` is called — Astro's `ClientRouter` checks `event.defaultPrevented` and skips its own navigation, and the browser's instant jump never happens. Propagation is deliberately **not** stopped, so the mobile menu still closes on its own listener.

Two details that are easy to break:

- the scroll is a `requestAnimationFrame` tween (`window.scrollTo({ behavior: 'instant' })`), not `scroll-behavior: smooth` — the CSS variant is switched off by the OS "reduce motion" setting and would not animate;
- `documentElement.style.scrollBehavior` is set to `auto` for the duration of the tween, otherwise the CSS smoothing would fight the per-frame steps.

Links are only intercepted when the path matches the current page; `/#section` from another page stays a normal (client-side) navigation. Targets use `scroll-mt-[72px]` on `WidgetWrapper`, which the script reads as the sticky-header offset.

## shadcn/ui Tokens

`src/assets/styles/shadcn.css` (imported by `tailwind.css`) defines the semantic variables shadcn/ui components expect and maps them to Tailwind utilities:

| shadcn utility                                                                   | Backed by                                       |
| -------------------------------------------------------------------------------- | ----------------------------------------------- |
| `bg-background`, `text-foreground`                                               | `--aw-color-bg-page`, `--aw-color-text-default` |
| `bg-card`, `bg-popover` (+ `-foreground`)                                        | page background / default text                  |
| `text-muted-foreground`                                                          | `--aw-color-text-muted`                         |
| `border-border`, `border-input`, `ring-ring`                                     | 15 % mix of text over background / primary      |
| `bg-destructive`, `text-destructive-foreground`                                  | fixed red / white                               |
| `text-primary-foreground`, `text-secondary-foreground`, `text-accent-foreground` | white                                           |
| `bg-chart-1..5`, `bg-sidebar*`                                                   | derived from primary / secondary / accent       |

Differences from a stock shadcn theme (kept on purpose): `bg-primary`, `bg-secondary`, `bg-accent` are AstroWind brand colours (shadcn uses `secondary`/`accent` as subtle surfaces), `text-muted` is a text colour and `bg-muted` is **not** defined as a surface, and the `rounded-*` scale is Tailwind's default (shadcn's `--radius` is defined but not mapped). See `use-shadcn-tokens.md`.

## Changing Colors

Edit `src/components/CustomStyles.astro`:

```css
:root {
  --aw-color-primary: rgb(1 97 239);
  --aw-color-secondary: rgb(1 84 207);
  --aw-color-accent: rgb(109 40 217);
  --aw-color-text-heading: rgb(0 0 0);
  /* optional: --aw-color-link: rgb(1 97 239); */
}
.dark {
  --aw-color-primary: rgb(1 97 239);
  /* ... */
}
```

Note: the demo pages wrap highlighted words in `text-accent dark:text-white` because the default purple accent has low contrast on the dark background. Remove `dark:text-white` or pick a lighter `--aw-color-accent` in `.dark` if you want the accent in dark mode.

## Changing Fonts

Fonts use Astro's native Fonts API (no `@fontsource` packages):

1. In `astro.config.ts`, edit the `fonts` array (provider, `name`, `cssVariable`, weights, subsets). Example: `fontProviders.google()` with `name: 'Poppins'` and `cssVariable: '--font-poppins'`.
2. In `src/layouts/Layout.astro`, update `<Font cssVariable="--font-poppins" preload />`.
3. In `src/components/CustomStyles.astro`, point `--aw-font-sans`, `--aw-font-serif` and `--aw-font-heading` at the new variable.

## Adding a New Theme Color

1. Add the CSS variable in `CustomStyles.astro` for both `:root` and `.dark`
2. Register in `tailwind.css` under `@theme`: `--color-yourcolor: var(--aw-color-yourcolor);`
3. Use as `bg-yourcolor`, `text-yourcolor`, etc.
