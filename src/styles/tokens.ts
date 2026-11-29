/**
 * Mend design tokens — "field notebook" direction.
 *
 * Calm, paper-and-ink surfaces with one working accent (spruce). Ochre is
 * reserved for the human review boundary and brick for destructive or safety
 * content; no other hues are used for decoration. Every text/background pair
 * below meets WCAG 2.2 AA (4.5:1) on both `paper` and `sheet`.
 */

export const FONT_BODY =
  '"Atkinson Hyperlegible Next Variable", "Atkinson Hyperlegible Next", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';

export const FONT_DISPLAY =
  '"Newsreader Variable", "Newsreader", ui-serif, Georgia, Cambria, "Times New Roman", serif';

export const RADIUS = {
  control: 8,
  surface: 10,
  dialog: 12,
} as const;

export const MOTION = {
  duration: '160ms',
  easing: 'cubic-bezier(0.2, 0, 0, 1)',
} as const;

export const LIGHT_COLORS = {
  paper: '#f4f1ea',
  sheet: '#fbfaf7',
  ink: '#1b2220',
  inkSoft: '#525c58',
  rule: 'rgba(27, 34, 32, 0.12)',
  ruleStrong: 'rgba(27, 34, 32, 0.28)',
  spruce: '#2c5a52',
  spruceDark: '#1f433d',
  spruceLight: '#4b7a71',
  ochre: '#875809',
  ochreLight: '#b9832a',
  ochreDark: '#64420a',
  brick: '#a33a2a',
  moss: '#3d6b3f',
  slate: '#3f5f74',
} as const;

export const DARK_COLORS = {
  paper: '#131816',
  sheet: '#1a201e',
  ink: '#ebe7df',
  inkSoft: '#aab2ad',
  rule: 'rgba(235, 231, 223, 0.12)',
  ruleStrong: 'rgba(235, 231, 223, 0.3)',
  spruce: '#8fc2b6',
  spruceDark: '#6aa497',
  spruceLight: '#b3d8cf',
  ochre: '#e2b264',
  ochreLight: '#efc983',
  ochreDark: '#b98a3c',
  brick: '#ee9483',
  moss: '#9bc99a',
  slate: '#9cbfd6',
} as const;

/**
 * Semantic tones a section or marker can carry. `neutral` is the default;
 * coloured tones are used only where colour carries meaning.
 */
export type Tone = 'neutral' | 'action' | 'review' | 'safety';
