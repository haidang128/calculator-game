---
name: Math Blitz
colors:
  surface: '#fcf8ff'
  surface-dim: '#dcd8e5'
  surface-bright: '#fcf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f2ff'
  surface-container: '#f0ecf9'
  surface-container-high: '#eae6f3'
  surface-container-highest: '#e4e1ee'
  on-surface: '#1b1b24'
  on-surface-variant: '#464555'
  inverse-surface: '#302f39'
  inverse-on-surface: '#f3effc'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4f44e2'
  primary: '#4d41df'
  on-primary: '#ffffff'
  primary-container: '#675df9'
  on-primary-container: '#fffbff'
  inverse-primary: '#c4c0ff'
  secondary: '#006e2f'
  on-secondary: '#ffffff'
  secondary-container: '#6bff8f'
  on-secondary-container: '#007432'
  tertiary: '#994100'
  on-tertiary: '#ffffff'
  tertiary-container: '#c05400'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e3dfff'
  primary-fixed-dim: '#c4c0ff'
  on-primary-fixed: '#100069'
  on-primary-fixed-variant: '#3622ca'
  secondary-fixed: '#6bff8f'
  secondary-fixed-dim: '#4ae176'
  on-secondary-fixed: '#002109'
  on-secondary-fixed-variant: '#005321'
  tertiary-fixed: '#ffdbca'
  tertiary-fixed-dim: '#ffb690'
  on-tertiary-fixed: '#341100'
  on-tertiary-fixed-variant: '#783200'
  background: '#fcf8ff'
  on-background: '#1b1b24'
  surface-variant: '#e4e1ee'
typography:
  display-math:
    fontFamily: Lexend
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-math-mobile:
    fontFamily: Lexend
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Lexend
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Lexend
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-bold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 16px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  container-margin: 24px
  gutter: 16px
---

## Brand & Style

The design system for this application is built on the intersection of **educational gamification and high-performance productivity**. It evokes a sense of "focused play"—an environment where the user feels the urgency of a timer but the encouragement of a friendly, polished interface.

The style is **Clean Modern with a Playful Edge**. It utilizes generous whitespace and a rigorous grid system to maintain clarity during high-speed gameplay, while using soft elevation, vibrant accents, and rounded geometry to remain approachable. The interface should feel "bouncy" yet precise, ensuring that the mental effort is spent on math, not navigating the UI.

## Colors

The color palette is designed for high legibility and instant feedback. 

- **Primary Accent (Indigo-Purple):** Used for primary actions, progress indicators, and branding elements.
- **Semantic Feedback:** Success (Green), Danger (Red), and Warning (Orange) are used strictly for feedback—correct answers, incorrect strikes, and low-time warnings.
- **Neutral Surfaces:** The system supports both light and dark modes. In light mode, surfaces are crisp white against a soft gray; in dark mode, surfaces use a deep navy-slate to maintain depth without pure black fatigue.

## Typography

This design system uses a dual-font strategy:
1. **Lexend:** Selected for its exceptional readability and "athletic" educational feel. It is used for all numbers, math problems, and major headings.
2. **Inter:** Used for functional UI elements, instructions, and secondary data to provide a clean, neutral balance to the bold display type.

Numerical data in the game view should always use the `display-math` role to ensure numbers are unmistakable at a glance. Labels use uppercase styling with slight letter spacing to differentiate functional metadata from game content.

## Layout & Spacing

The system follows a **16px base grid**. Layouts should prioritize a centralized "Game Arena" where the math problems reside.

- **Mobile:** A single-column fluid layout with 24px side margins.
- **Desktop/Tablet:** A fixed-width central container (max-width: 600px) to keep eye-tracking movement minimal during gameplay.
- **Rhythm:** Use `lg` (24px) spacing between distinct cards or sections, and `md` (16px) for internal padding within cards and containers.

## Elevation & Depth

Hierarchy is achieved through a mix of **Tonal Layers** and **Soft Ambient Shadows**.

- **Level 0 (Background):** Solid background color (`#F8F9FA` or `#1A1A2E`).
- **Level 1 (Cards):** Raised 2px (Y-offset) with a 12px blur, using a very low-opacity shadow (8% black in light mode, 20% black in dark mode).
- **Level 2 (Active/Interactive):** Buttons and active input fields use a slightly more pronounced shadow (4px Y-offset) to suggest pressability.
- **Inner Depth:** For "sunken" elements like progress bar tracks or empty input wells, use a 1px soft inner stroke rather than an inner shadow to maintain the clean aesthetic.

## Shapes

The shape language is consistently rounded to reinforce the "playful" aspect of the brand.

- **Cards/Modules:** 16px (`rounded-lg`) radius.
- **Buttons/Inputs:** 12px (`rounded-md`) radius.
- **Chips/Badges:** Full pill-shape for high-contrast status indicators.
- **Interactive Elements:** Active states should include a subtle 2px scale-down transform to give a tactile, squishy feel upon clicking or tapping.

## Components

### Buttons
- **Primary:** Solid `#6C63FF` with white text. Includes a 4px bottom "border-shadow" of a darker indigo to give a 3D effect.
- **Secondary:** Transparent background with a 2px stroke of the Primary color.
- **Feedback States:** Success/Danger colors applied to buttons during the reveal of an answer.

### Math Cards
The central component of the system. Large, centered typography (`display-math`). The card should have a 16px radius and a subtle 1px border (`#E5E7EB` in light mode). On a correct answer, the entire card border should flash Green.

### Progress & Timers
- **Timer Bar:** A thick (12px) horizontal bar at the top of the screen. As time runs out, the color transitions from Primary Indigo to Warning Orange to Danger Red.
- **Streak Chips:** Small pill-shaped badges that appear near the score, using the Warning Orange color to denote "heat."

### Input Fields (Number Pad)
In-game number pads use large, tactile buttons (min-size 64x64px) with 12px rounding. Each button should have a clear active state that shifts the background color slightly darker.

### Feedback Toasts
Short-lived overlays that appear in the center of the screen (e.g., "+10 pts" or "Combo x2"). These use the `Lexend` font and a "pop-in" animation with a slight bounce (overshoot).