import { createTheme } from '@mui/material/styles';
import {
  DARK_COLORS,
  FONT_BODY,
  FONT_DISPLAY,
  LIGHT_COLORS,
  MOTION,
  RADIUS,
} from './tokens';

type ColorSet = typeof LIGHT_COLORS | typeof DARK_COLORS;

function paletteFrom(c: ColorSet, onAccent: string) {
  return {
    primary: { main: c.accent, light: c.accentLight, dark: c.accentDark, contrastText: c.onAccentFill },
    secondary: { main: c.slate, contrastText: onAccent },
    warning: { main: c.ochre, light: c.ochreLight, dark: c.ochreDark, contrastText: onAccent },
    error: { main: c.brick, contrastText: onAccent },
    success: { main: c.moss, contrastText: onAccent },
    info: { main: c.slate, contrastText: onAccent },
    background: { default: c.paper, paper: c.sheet },
    text: { primary: c.ink, secondary: c.inkSoft },
    divider: c.rule,
  };
}

const LIGHT_PALETTE = paletteFrom(LIGHT_COLORS, '#ffffff');
const DARK_PALETTE = paletteFrom(DARK_COLORS, DARK_COLORS.paper);

const SEVERITIES = ['info', 'success', 'warning', 'error'] as const;
type Severity = (typeof SEVERITIES)[number];

function createOutlinedAlertVariant(severity: Severity) {
  return {
    props: { variant: 'outlined' as const, severity },
    style: {
      borderColor: `var(--mui-palette-${severity}-main)`,
      color: 'var(--mui-palette-text-primary)',
      '& .MuiAlert-icon': {
        color: `var(--mui-palette-${severity}-main)`,
      },
    },
  };
}

// Status chips are quiet tonal labels: a faint wash, a hairline in the same
// hue, and the hue itself as text. Colour is only used where it carries meaning.
const CHIP_TONAL_COLORS = ['primary', 'success', 'warning', 'error'] as const;

function createTonalChipVariant(color: (typeof CHIP_TONAL_COLORS)[number]) {
  return {
    props: { variant: 'outlined' as const, color },
    style: {
      backgroundColor: `rgb(var(--mui-palette-${color}-mainChannel) / 0.08)`,
      borderColor: `rgb(var(--mui-palette-${color}-mainChannel) / 0.35)`,
      color: `var(--mui-palette-${color}-main)`,
    },
  };
}

const FADE = `${MOTION.duration} ${MOTION.easing}`;

export const mendTheme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'class',
  },
  colorSchemes: {
    light: { palette: LIGHT_PALETTE },
    dark: { palette: DARK_PALETTE },
  },
  shape: {
    borderRadius: RADIUS.control,
  },
  spacing: 8,
  typography: {
    fontFamily: FONT_BODY,
    h1: {
      fontFamily: FONT_DISPLAY,
      fontSize: '1.5rem',
      lineHeight: 1,
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
    h2: {
      fontFamily: FONT_DISPLAY,
      fontSize: '1.625rem',
      lineHeight: 1.15,
      fontWeight: 500,
      letterSpacing: '-0.012em',
    },
    h3: {
      fontSize: '1.0625rem',
      lineHeight: 1.4,
      fontWeight: 650,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.9375rem',
      lineHeight: 1.55,
    },
    overline: {
      fontSize: '0.75rem',
      lineHeight: 1.4,
      fontWeight: 650,
      letterSpacing: '0.09em',
      textTransform: 'uppercase',
    },
    button: {
      textTransform: 'none',
      fontWeight: 650,
      fontSize: '1rem',
      letterSpacing: 0,
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          minHeight: 44,
          borderRadius: RADIUS.control,
          paddingLeft: 20,
          paddingRight: 20,
          transition: `background-color ${FADE}, border-color ${FADE}, color ${FADE}`,
        },
        sizeSmall: {
          minHeight: 40,
          paddingLeft: 14,
          paddingRight: 14,
          fontSize: '0.9375rem',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
        outlined: {
          borderColor: 'var(--mui-palette-text-primary)',
          color: 'var(--mui-palette-text-primary)',
          backgroundColor: 'transparent',
          '&:hover': {
            backgroundColor: 'rgb(var(--mui-palette-text-primaryChannel) / 0.06)',
          },
        },
      },
      variants: [
        // Primary actions use the light aquamarine fill with deep ink text;
        // the deep teal stays reserved for text-weight accents and focus.
        {
          props: { variant: 'contained' as const, color: 'primary' as const },
          style: {
            backgroundColor: 'var(--mend-accent-fill)',
            color: 'var(--mend-on-accent-fill)',
            '&:hover': {
              backgroundColor:
                'color-mix(in srgb, var(--mend-accent-fill) 86%, var(--mui-palette-primary-main))',
            },
          },
        },
      ],
    },
    MuiIconButton: {
      defaultProps: { disableRipple: true },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: RADIUS.surface,
          border: '1px solid var(--mui-palette-divider)',
          boxShadow: 'none',
          backgroundImage: 'none',
          backgroundColor: 'var(--mui-palette-background-paper)',
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          boxShadow: '0 12px 32px -12px rgb(0 0 0 / 0.25)',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: RADIUS.control,
          backgroundColor: 'var(--mui-palette-background-paper)',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgb(var(--mui-palette-text-primaryChannel) / 0.28)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          fontWeight: 650,
          height: 28,
          fontSize: '0.8125rem',
          letterSpacing: '0.01em',
        },
        sizeSmall: {
          height: 26,
          '& .MuiChip-label': {
            paddingLeft: 8,
            paddingRight: 8,
          },
        },
        label: {
          paddingLeft: 10,
          paddingRight: 10,
        },
        outlined: {
          backgroundColor: 'transparent',
        },
      },
      variants: [
        ...CHIP_TONAL_COLORS.map(createTonalChipVariant),
        {
          props: { variant: 'outlined' as const, color: 'default' as const },
          style: {
            backgroundColor: 'transparent',
            borderColor: 'var(--mui-palette-divider)',
            color: 'var(--mui-palette-text-secondary)',
          },
        },
      ],
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: RADIUS.control,
          alignItems: 'flex-start',
          fontSize: '0.9375rem',
        },
        outlined: {
          backgroundColor: 'var(--mui-palette-background-paper)',
          color: 'var(--mui-palette-text-primary)',
          '& .MuiAlert-action .MuiIconButton-root': {
            color: 'var(--mui-palette-text-secondary)',
          },
        },
      },
      variants: SEVERITIES.map(createOutlinedAlertVariant),
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: RADIUS.dialog,
          padding: 8,
          boxShadow: '0 24px 64px -24px rgb(0 0 0 / 0.35)',
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontFamily: FONT_DISPLAY,
          fontSize: '1.5rem',
          fontWeight: 500,
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          textUnderlineOffset: '0.2em',
          textDecorationThickness: '1px',
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        ':root': {
          colorScheme: 'light dark',
          '--mend-accent-fill': LIGHT_COLORS.accentFill,
          '--mend-on-accent-fill': LIGHT_COLORS.onAccentFill,
        },
        ':root.dark': {
          '--mend-accent-fill': DARK_COLORS.accentFill,
          '--mend-on-accent-fill': DARK_COLORS.onAccentFill,
        },
        '*': {
          boxSizing: 'border-box',
        },
        'html, body': {
          caretColor: 'var(--mui-palette-primary-main)',
          scrollbarColor:
            'var(--mui-palette-text-secondary) var(--mui-palette-background-default)',
          backgroundColor: 'var(--mui-palette-background-default)',
          fontFeatureSettings: '"kern", "liga"',
          textRendering: 'optimizeLegibility',
          WebkitFontSmoothing: 'antialiased',
        },
        'time, [data-numeric]': {
          fontVariantNumeric: 'tabular-nums',
        },
        '::selection': {
          backgroundColor: 'rgb(var(--mui-palette-primary-mainChannel) / 0.22)',
          color: 'var(--mui-palette-text-primary)',
        },
      },
    },
  },
});
