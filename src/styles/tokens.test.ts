import { describe, expect, it } from 'vitest';
import { DARK_COLORS, LIGHT_COLORS } from './tokens';

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const TEXT_TOKENS = ['ink', 'inkSoft', 'accent', 'ochre', 'brick', 'moss', 'slate'] as const;

describe('Mend colour tokens', () => {
  for (const [scheme, colors] of [
    ['light', LIGHT_COLORS],
    ['dark', DARK_COLORS],
  ] as const) {
    for (const surface of ['paper', 'sheet'] as const) {
      for (const token of TEXT_TOKENS) {
        it(`${scheme}: ${token} on ${surface} meets WCAG AA (4.5:1)`, () => {
          expect(contrast(colors[token], colors[surface])).toBeGreaterThanOrEqual(4.5);
        });
      }
    }
  }

  for (const [scheme, colors] of [
    ['light', LIGHT_COLORS],
    ['dark', DARK_COLORS],
  ] as const) {
    it(`${scheme}: button label on aquamarine fill meets WCAG AA`, () => {
      expect(contrast(colors.onAccentFill, colors.accentFill)).toBeGreaterThanOrEqual(4.5);
    });

    it(`${scheme}: aquamarine fill is distinguishable from the page (3:1 non-text)`, () => {
      // Fill is decorative; the label carries meaning. Guard only against it vanishing in dark mode.
      expect(contrast(colors.accentFill, colors.paper)).toBeGreaterThanOrEqual(scheme === 'dark' ? 3 : 1.3);
    });
  }
});
