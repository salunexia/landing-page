# Salunexia Design System (`DESIGN.md`)

## Direction

- **Concept**: A calm, trustworthy Jakarta clinical desk where everyday WhatsApp messages become structured clinic workflows.
- **Posture**: Light-first clinical precision with human warmth. Pure white primary canvas (`#FFFFFF`), whisper lavender-tinted secondary surface (`#F7F5FB`), committed deep plum-purple (`#5B21B6`) as primary brand authority, and clinical blue (`#2F7CF6`) drawn from `logo.jpeg` strictly as a minor secondary accent.
- **Anti-slop rules**: No generic AI indigo (`#6366f1`), no purple-to-blue gradient blobs, no cards for non-interactive content, no eyebrow pill badges above headings, no emojis, no invented metrics, no stock newsletter close.

## Color Tokens

| Role | Hex | Usage |
| --- | --- | --- |
| `canvas` | `#FFFFFF` | Primary page background |
| `surface` | `#F7F5FB` | Alternating section surface |
| `surface-subtle` | `#F1ECF9` | Active row highlight, subtle chips |
| `ink` | `#171123` | Headings and primary text (>15:1 on white) |
| `ink-secondary` | `#4C435E` | Body copy (>7.5:1 on white) |
| `ink-muted` | `#6E6482` | Captions, metadata (>5.1:1 on white) |
| `border` | `#E5DFEE` | Hairline dividers and interactive borders |
| `brand` | `#5B21B6` | Primary CTA fills, active accents (8.9:1 with white) |
| `brand-hover` | `#4C1D95` | Primary CTA hover |
| `brand-deep` | `#2E1065` | Closing contact band background |
| `brand-soft` | `#F3EEFC` | Soft brand highlight |
| `care` | `#2F7CF6` | Minor logo-matched blue (focus rings, clinical status, WhatsApp read ticks) |
| `care-deep` | `#1D5FD1` | Accessible blue text/icons on light tint |
| `care-soft` | `#ECF4FF` | Soft blue tint for clinical badges |

## Typography

- **Primary**: `Plus Jakarta Sans` (400, 500, 600, 700) — headings, UI, body copy.
- **Monospace**: `JetBrains Mono` (400, 500) — timestamps, phone numbers, booking queue IDs only.
- **Scale**:
  - Display H1: `clamp(2.35rem, 4.5vw, 3.6rem)` / `1.08` / `-0.025em`
  - Section H2: `clamp(1.85rem, 3vw, 2.45rem)` / `1.15` / `-0.02em`
  - Subheading H3: `1.25rem` / `1.3`
  - Body: `1rem`–`1.125rem` / `1.65`

## Layout & Spacing

- Max container width: `1160px` (`px-5 sm:px-8`)
- Spacing ladder: `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96px`
- Radii: `10px` controls (`rounded-control`), `16px` interactive panels (`rounded-panel`), `24px` WhatsApp preview frame (`rounded-device`)

## Motion

- Baseline adopted from `better-design/assets/motion/interaction-kit.css`.
- Press compression: `80ms` down, `520ms` damped spring release (`--ui-spring-pop`).
- Focus ring: `#2F7CF6` grows smoothly into place (`160ms`).
- Full `prefers-reduced-motion: reduce` fallback preserving state visibility without spatial travel.
