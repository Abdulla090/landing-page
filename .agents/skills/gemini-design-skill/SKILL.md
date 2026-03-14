---
name: gemini-design
description: >
  Hyper-premium, senior-level UI/UX design system for building production-grade React interfaces.
  Trigger this skill for ANY frontend, UI component, dashboard, app screen, landing page, design
  system, or visual interface request. Mandatory when the user mentions design, UI, components,
  screens, layouts, cards, grids, animations, or anything visual. This skill enforces strict
  no-AI-gradient rules, animated bento grids, premium icon libraries, custom editorial fonts,
  and motion-first design with Framer Motion, shadcn/ui (customized), and Radix primitives.
  Never skip this skill for visual work — it defines the non-negotiable design standard.
---

# Gemini Design Skill

A mandatory design standard for producing **hyper-sleek, senior-level, ultra-modern** React
interfaces. Every word in this skill is equally critical. There are no optional sections.

---

## Core Design Philosophy

Before writing a single line of code, internalize this:

- **This is not a template exercise.** Every output must feel like it was designed by a world-class
  product design team with unlimited budget and taste.
- **Senior-level means irreducibly deliberate.** Every spacing value, every font weight, every
  animation curve, every shadow — is a conscious choice, not a default.
- **Modern does not mean trendy.** It means timeless craft applied to current paradigms.
- **Sleek is not sparse.** It is maximum intentionality at minimum noise.

---

## Non-Negotiable Rules

These rules are absolute. Violating any single one invalidates the output.

### 1. Zero AI Gradients
- **Banned**: `linear-gradient(135deg, #667eea, #764ba2)`, purple-to-blue fades, cyan-to-pink,
  neon synthwave palettes, rainbow washes, pastel ombre.
- **Allowed**: Sophisticated gradients only — monochromatic depth gradients, dark-to-darker
  atmospheric gradients, ultra-subtle noise-textured mesh gradients, single-hue luminance shifts.
- A gradient must serve a purpose: depth, focus, atmosphere. Never decoration.

### 2. No Traditional Cards or Basic Bento Layouts
- **Banned**: Plain `rounded-lg border bg-card` shadcn cards, symmetric grid-3 bento layouts,
  equal-height rows, cookie-cutter dashboard panels.
- **Required**: **Animated Custom Bento Grids** — asymmetric CSS Grid layouts with `grid-column`
  and `grid-row` spanning, hero cells, micro cells, irregular rhythm. Every grid is unique.
  Cells must have entrance animations, hover states with micro-transforms, and visual hierarchy
  through size differentiation.

### 3. Premium Icons Only
Use **one or more** of these libraries. Never use emoji or generic icon sets:
- **Lucide React** — `lucide-react` (primary, clean, geometric)
- **Phosphor Icons** — `@phosphor-icons/react` (expressive, weight variants)
- **Tabler Icons** — `@tabler/icons-react` (technical, precise)
- **Heroicons** — `@heroicons/react` (Apple-adjacent, refined)
- Mix libraries intentionally — use Phosphor's `Duotone` or `Fill` weight for accent moments,
  Lucide for body UI, Tabler for data-dense interfaces.

### 4. Typography — Italic Premium Editorial Fonts
Typography defines the entire personality of the interface. Rules:
- **Display / Heading**: Use an italic-capable serif or high-contrast sans-serif with real
  personality. Load from Google Fonts or define as a CSS custom font.
  Recommended pairings:
  - `Playfair Display` (italic) + `DM Sans` (body)
  - `Cormorant Garamond` (italic) + `Inter` (body) — *only* Inter when paired with a strong display
  - `Fraunces` (variable, italic) + `Outfit`
  - `Editorial New` / `PP Editorial` (if available via self-hosting) + `Geist`
  - `Italiana` + `Manrope`
- **Body**: Clean, readable, modern sans-serif. No Arial. No system-ui alone.
- **Monospace** (when needed): `Geist Mono`, `JetBrains Mono`, `Fira Code`
- Use **`font-style: italic`** on display text deliberately — not everywhere, but as a design
  accent that elevates the typographic voice.
- Use `font-feature-settings: "ss01", "cv01"` for OpenType refinement where supported.
- Letter spacing on headings: tighten (`-0.02em` to `-0.05em`) for large display type.

---

## Technology Stack

Always use the **latest stable versions** of these libraries. Never fall back to older patterns.

### Required Core
- **React** with hooks — functional components only
- **Tailwind CSS v4** (or v3 with JIT) — utility-first, with `@layer components` for reusable
  design tokens
- **Framer Motion** (`motion/react`) — for all non-trivial animations. Not CSS alone for
  complex interactions.
- **shadcn/ui** — but always **customized**. Never use shadcn defaults out of the box.
  Override `--radius`, `--background`, `--foreground`, `--card`, `--muted` in `:root`.
  Extend beyond shadcn with custom primitives.

### Recommended Additional Libraries
- **Radix UI Primitives** — `@radix-ui/react-*` for accessible unstyled components
  (Dialog, Tooltip, Popover, Select, etc.)
- **CMDK** — `cmdk` for command palette interfaces
- **Vaul** — `vaul` for mobile-native drawer sheets
- **Sonner** — toast notifications (replaces shadcn's toast, far superior)
- **React Spring** — `@react-spring/web` for physics-based animations (use alongside Framer)
- **AutoAnimate** — `@formkit/auto-animate` for list transitions without boilerplate
- **Recharts** — `recharts` for data visualization (customize heavily, no default colors)
- **@tanstack/react-table** — for data-dense table interfaces

---

## Animation Standards

Animation is not optional decoration. It is **structure made temporal**.

### Entrance Animations
Every major element enters the viewport with intention:
```
initial={{ opacity: 0, y: 24 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
```
- Use `staggerChildren` on containers (0.06s–0.12s stagger) for list/grid reveals.
- Never use linear easing. Always use custom cubic-bezier or named Framer easings.

### Hover Micro-Interactions
- Bento cells: `whileHover={{ scale: 1.015, y: -2 }}` with `transition={{ type: "spring", stiffness: 400, damping: 30 }}`
- Buttons: subtle `whileTap={{ scale: 0.97 }}` + background shift
- Icons: independent `whileHover` rotation or scale for accent icons
- Text links: underline draw animation via CSS `clip-path` or pseudo-element width transition

### Scroll Animations
- Use `useInView` from Framer Motion for scroll-triggered reveals
- `once: true` by default — elements animate in once, cleanly
- Threshold: `0.15` to `0.3` depending on element size

### Transitions
- Page/panel transitions: `AnimatePresence` with `mode="wait"`
- State changes (loading/loaded, empty/filled): always animated, never instant swaps
- Color/background transitions: always `transition: all 300ms ease` minimum

---

## Custom Animated Bento Grid — Implementation Pattern

This is the mandatory layout system. Adapt column counts and spanning to the content.

```jsx
// Bento grid with asymmetric spanning
const gridConfig = {
  container: "grid grid-cols-12 grid-rows-[auto] gap-3 p-6",
  hero: "col-span-8 row-span-2",      // dominant cell
  wide: "col-span-12",                 // full-width accent
  tall: "col-span-4 row-span-2",       // vertical emphasis
  standard: "col-span-4",              // base unit
  micro: "col-span-3",                 // compact accent
  double: "col-span-6",                // balanced pair
}

// Cell component with entrance + hover animation
const BentoCell = ({ children, className, delay = 0 }) => (
  <motion.div
    className={cn(
      "relative overflow-hidden rounded-2xl border border-white/[0.06]",
      "bg-neutral-950/80 backdrop-blur-xl",
      className
    )}
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{
      duration: 0.5,
      delay,
      ease: [0.215, 0.61, 0.355, 1.0]
    }}
    whileHover={{
      scale: 1.012,
      borderColor: "rgba(255,255,255,0.12)",
      transition: { type: "spring", stiffness: 500, damping: 35 }
    }}
  >
    {/* Subtle inner glow on hover — CSS-only */}
    <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500
                    bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />
    {children}
  </motion.div>
)
```

**Cell interior rules:**
- Padding: `p-6` or `p-8` — never less than 24px
- Icon placement: top-left with text, or centered as a hero element
- Typography hierarchy inside cells: one large metric/stat, one label, optional supporting text
- Never center-align body text in cells — left-align creates professional reading rhythm
- Data/metrics: large `text-5xl` or `text-6xl` tabular-nums with a muted label beneath

---

## Color System

### Foundational Dark Mode (Default)
```css
:root {
  --bg-base: #09090b;          /* zinc-950 — not pure black */
  --bg-surface: #111113;       /* elevated surface */
  --bg-overlay: #18181b;       /* cards, modals */
  --border-subtle: rgba(255,255,255,0.06);
  --border-default: rgba(255,255,255,0.10);
  --text-primary: #fafafa;
  --text-secondary: #a1a1aa;   /* zinc-400 */
  --text-muted: #52525b;       /* zinc-600 */
  --accent: #e4e4e7;           /* near-white accent, or chosen brand hue */
}
```

### Accent Color Rules
- Use **one** accent color. Not two. One.
- Acceptable accent directions: warm amber (`#f59e0b`), electric indigo (`#6366f1`),
  slate blue (`#3b82f6`), forest green (`#10b981`), burnt sienna (`#ef4444`)
- Accent appears on: CTAs, active states, key data points, one decorative element
- It does NOT appear on: backgrounds, borders in bulk, text en masse

### Light Mode (When Required)
```css
:root {
  --bg-base: #fafafa;
  --bg-surface: #ffffff;
  --border-subtle: rgba(0,0,0,0.06);
  --text-primary: #09090b;
  --text-secondary: #71717a;
}
```

---

## Spacing & Layout Principles

- **Base grid**: 4px. All spacing is a multiple of 4.
- **Section padding**: 80px–120px vertical, 24px–48px horizontal (responsive)
- **Internal component padding**: 24px–32px
- **Gap between grid cells**: 12px–16px
- **Negative space**: Use it aggressively. Dense ≠ cluttered. Breathe.
- **Max content width**: 1280px centered, with `px-6 md:px-12` gutters

---

## Component Quality Checklist

Before finalizing any output, verify:

- [ ] No AI gradients used anywhere
- [ ] Bento grid is asymmetric with varied `col-span`/`row-span`
- [ ] All animations use Framer Motion with custom easing curves
- [ ] Typography uses a premium italic-capable display font
- [ ] Icons are from Lucide, Phosphor, Tabler, or Heroicons — not emoji
- [ ] shadcn/ui components are visually customized beyond defaults
- [ ] Color system uses one accent color with restraint
- [ ] Hover states exist on all interactive elements
- [ ] Entrance animations are staggered, not simultaneous
- [ ] Spacing uses consistent 4px-grid multiples
- [ ] No placeholder `text-gray-500` or unstyled defaults remain

---

## What "Senior Level" Means in Practice

A senior-level interface has these qualities that junior work does not:

1. **Intentional contrast ratios** — not just accessibility-compliant, but designed contrast that
   creates visual hierarchy and guides the eye.
2. **Typographic scale** — a locked type scale (e.g., 12/14/16/20/24/32/48/64) used consistently,
   never arbitrary font sizes.
3. **Contextual density** — data-heavy sections are dense; breathing sections are generous.
   The rhythm alternates with purpose.
4. **Invisible grid** — the underlying grid is felt but never seen. Elements align because of
   spatial intelligence, not accident.
5. **Transition coherence** — every animated element in a view uses the same easing family.
   Spring for spatial transforms. Ease-out for opacity/scale reveals.
6. **One hero moment** — every screen has one element that commands the eye: a large metric,
   a dramatic typographic treatment, an animated focal point. One. Not five.

---

## Reference: Font Loading (Google Fonts CDN)

For Playfair Display + DM Sans (primary recommended pairing):
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
```

For Fraunces + Outfit (editorial-modern pairing):
```html
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;1,9..144,300;1,9..144,600&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet" />
```

---

## Final Standard

Every output produced under this skill must be something a senior product designer would be
proud to put in their portfolio. Not a good start. Not a solid foundation. A **finished,
polished, shippable** piece of craft.

If it looks like it could have been generated by a default AI prompt, it has failed.
If it looks like it was made by a 10-person design team with a three-week sprint, it has succeeded.
