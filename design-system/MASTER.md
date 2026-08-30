# HHWS "Horizon" — Master Design System

> Source of truth for the concept-note website. Reconciles the **ui-ux-pro-max** skill
> output (accessibility discipline, anti-patterns, bento-grid showcase pattern, pre-delivery
> checklist) with the **Master Build Prompt §4** art direction. Where the generator's default
> (Liquid Glass + Playfair + pink `#EC4899` CTA) conflicts with the brief, the prompt wins —
> the pink CTA is explicitly the "AI purple/pink" anti-pattern the skill itself warns against.

## 1. Art Direction — "Ink and Desert Light"

Quietly luxurious, cinematic, editorial. A dark, cinematic hero that opens into airy, editorial
light sections. High-contrast display serif against a clean grotesque; generous negative space;
data-storytelling motifs (plotted lines, points, gridlines) as restrained decoration. One
confident metallic accent. Motion that feels weighty and intentional — never bouncy or spammy.

Reference tier: Pentagram / Active Theory / Locomotive. **Not** a startup landing page.

## 2. Palette

| Role | Token | Hex | Usage |
|------|-------|-----|-------|
| Ink base (dark sections) | `ink` | `#0E1116` | Hero + dark section backgrounds |
| Ink surface | `ink-soft` | `#161B23` | Cards/surfaces on dark |
| Warm bone (light sections) | `bone` | `#F2ECE0` | Editorial light section backgrounds |
| Bone surface | `bone-soft` | `#FAF7F0` | Cards/surfaces on light |
| Deep sustainability green | `green` | `#11463D` | Secondary brand, accent blocks |
| Green deep | `green-deep` | `#0C342D` | Hover/pressed green |
| Metallic accent (premium) | `brass` | `#C2A14D` | Hairlines, eyebrows, focus, display accents |
| Brass light | `brass-light` | `#D8BE7A` | Brass hover/large text on ink |
| Qatar maroon (sparingly) | `maroon` | `#7A1C2E` | Rare emphasis only |
| Data/UI cool neutral | `steel` | `#2C5F7C` | Data motifs, gridlines, charts |

**Contrast rules (WCAG AA, ≥ 4.5:1 body):**
- On `ink`: body text = `bone` / `#E8E2D6`; never use `brass` for body (accents/large display only).
- On `bone`: body text = `ink` (`#0E1116`); muted text = `#46505A` (≥ 4.5:1 on bone), never lighter.
- Brass is decorative; pair with shape/weight, never color-as-only-indicator.

## 3. Typography

- **Display:** Fraunces (variable, high-contrast editorial serif) — headlines, kinetic type.
  Tight leading on display; allow italic for editorial flourish.
- **Body / UI:** Inter — comfortable leading (1.5–1.7), 16px+ on mobile.
- **Labels / numbers / eyebrows:** Space Grotesk — uppercase tracking for eyebrows and the
  oversized section numbers (data/technical register).
- Scale: large, confident headlines (clamp-based fluid type). Line length 65–75ch for body.

## 4. Motion Language

- Signature easing (entrances): `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) → token `--ease-expo`.
- Big reveals 600–1000ms; micro-interactions 150–300ms.
- Animate **transform/opacity only**. Never animate layout-thrashing props (width/height/top).
- Calm, deliberate weight. No bounce, jitter, or fast "cheap" animation (skill anti-pattern).

## 5. Layout

Editorial grid with intentional asymmetry. Bento-style cards for Themes/Objectives/Outcomes.
Oversized section numbers. Thin rules and gridlines as a recurring data motif. Consistent
container max-width; floating nav with edge spacing; reserve space to avoid layout shift.

## 6. Signature Interactions

1. **Custom dynamic cursor** — dot + lagging ring (lerp), magnetic hover, context states
   (View / +), `mix-blend-mode: difference` over imagery. Desktop only; native fallback on
   touch and `prefers-reduced-motion`.
2. **Animated tabs** — primary nav; Framer Motion `layoutId` morphing indicator; choreographed
   cross-fade + vertical move + clip reveal; roving tabindex/arrow keys; hash deep-linking.
3. **Expandable bento cards** — accessible disclosure (`button` + `aria-expanded` + region);
   smooth height/opacity; reduced-motion = instant toggle.
4. **Cinematic scroll** — GSAP ScrollTrigger staggered reveals, pinned "evidence → action" beat,
   parallax, scroll-tracked section numbers, thin progress bar.
5. **Generated hero background** — WebGL/canvas "video-like" plotted-line/aurora field; muted,
   perf-budgeted; static fallback + reduced-motion freeze.

## 7. Anti-Patterns (obey — from the skill + prompt)

- ❌ AI purple/pink gradients (incl. the generator's own `#EC4899` CTA suggestion).
- ❌ Emojis as icons → use inline SVG (Lucide).
- ❌ Missing hover/focus states; hover transforms that shift layout.
- ❌ Fast/cheap animation; transparent glass invisible in light mode.
- ❌ Fabricated copy — all text comes from `HHWS_Concept_Note_Website_Brief.md`.

## 8. Pre-Delivery Checklist (run at the end)

- [ ] No emojis as icons; consistent Lucide set.
- [ ] `cursor-pointer` semantics on all clickable elements (under custom cursor).
- [ ] Hover states smooth (150–300ms), no layout shift.
- [ ] Text contrast ≥ 4.5:1 in both ink and bone schemes.
- [ ] Visible focus states for keyboard nav.
- [ ] `prefers-reduced-motion` fully respected (Lenis off, hero frozen, instant reveals).
- [ ] Responsive at 375 / 768 / 1024 / 1440.
- [ ] No horizontal scroll on mobile; all images have alt text; inputs labelled.
