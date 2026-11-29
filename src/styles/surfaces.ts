import type { SxProps, Theme } from '@mui/material/styles';
import type { Tone } from './tokens';

/**
 * Shared layout tokens for section-level sheets. Width is owned by the
 * dashboard grid in App.tsx, not by the sheet.
 */
export const sectionSurfaceSx: SxProps<Theme> = {
  p: { xs: 2.5, sm: 3.5 },
};

/**
 * Section identity keys. Sections are told apart by their serif heading;
 * only three keys carry a colour, and each colour means something:
 * actions (spruce, work you can do), review (ochre, your decision is needed)
 * and safety (brick, the safety boundary).
 */
export type SectionTintKey = 'case' | 'review' | 'actions' | 'records' | 'drafts' | 'activity' | 'safety';

export const SECTION_TONES: Record<SectionTintKey, Tone> = {
  case: 'neutral',
  records: 'neutral',
  drafts: 'neutral',
  activity: 'neutral',
  actions: 'action',
  review: 'review',
  safety: 'safety',
};

const TONE_VAR: Record<Tone, string> = {
  neutral: 'var(--mui-palette-text-secondary)',
  action: 'var(--mui-palette-primary-main)',
  review: 'var(--mui-palette-warning-main)',
  safety: 'var(--mui-palette-error-main)',
};

export function toneColor(tone: Tone): string {
  return TONE_VAR[tone];
}

/**
 * Ordinal marker used in ordered task lists: a serif numeral in the list's
 * tone. Decorative only (aria-hidden); list semantics carry the order.
 */
export function ordinalSx(tone: Tone) {
  return {
    flex: '0 0 auto',
    width: 28,
    fontFamily: 'var(--mend-font-display)',
    fontSize: '1.375rem',
    lineHeight: 1.2,
    fontWeight: 500,
    fontVariantNumeric: 'lining-nums tabular-nums',
    color: TONE_VAR[tone],
  } as const;
}

/**
 * The "Needs your review" sheet is the one place where the person exercises
 * the human authority boundary, so it is the only surface with a coloured
 * frame: an ochre hairline and a faint ochre wash over the opaque sheet.
 */
export const reviewSurfaceSx = {
  p: { xs: 2.5, sm: 3.5 },
  backgroundColor: 'var(--mui-palette-background-paper)',
  backgroundImage:
    'linear-gradient(rgb(var(--mui-palette-warning-mainChannel) / 0.05), rgb(var(--mui-palette-warning-mainChannel) / 0.05))',
  borderColor: 'rgb(var(--mui-palette-warning-mainChannel) / 0.55)',
} as const;
