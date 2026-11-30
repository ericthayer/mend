/**
 * Mend design tokens — "field notebook" direction, clinical aquamarine palette.
 *
 * Cool, clean surfaces with one working accent: deep teal for text-weight
 * uses and light aquamarine for primary button fills. Ochre is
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
  paper: '#edf5f4',
  sheet: '#fbfdfd',
  ink: '#11292a',
  inkSoft: '#495f60',
  rule: 'rgba(17, 41, 42, 0.12)',
  ruleStrong: 'rgba(17, 41, 42, 0.28)',
  /** Deep teal: links, focus, icons, ordinals and other accent text. */
  accent: '#0b6b65',
  accentDark: '#08514c',
  accentLight: '#2f8a83',
  /** Light aquamarine: primary button fills. Carries `onAccentFill` text. */
  accentFill: '#86e0d0',
  onAccentFill: '#06322f',
  ochre: '#875809',
  ochreLight: '#b9832a',
  ochreDark: '#64420a',
  brick: '#a33a2a',
  moss: '#2c6b4c',
  slate: '#3b5e77',
} as const;

export const DARK_COLORS = {
  paper: '#0e1a1b',
  sheet: '#142224',
  ink: '#e5f1ef',
  inkSoft: '#a3b9b7',
  rule: 'rgba(229, 241, 239, 0.12)',
  ruleStrong: 'rgba(229, 241, 239, 0.3)',
  accent: '#7fdccc',
  accentDark: '#5cc3b2',
  accentLight: '#a6ebdf',
  accentFill: '#7fdccc',
  onAccentFill: '#06322f',
  ochre: '#e2b264',
  ochreLight: '#efc983',
  ochreDark: '#b98a3c',
  brick: '#ee9483',
  moss: '#9bd3ae',
  slate: '#9cc3dc',
} as const;

/**
 * Semantic tones a section or marker can carry. `neutral` is the default;
 * coloured tones are used only where colour carries meaning.
 */
export type Tone = 'neutral' | 'action' | 'review' | 'safety';
