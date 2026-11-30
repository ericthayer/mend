import type { ReactNode } from 'react';
import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { ClipboardCheckIcon, FolderIcon, ListChecksIcon } from './icons';
import { IconTile } from './SectionCard';
import type { SectionTintKey } from '../styles/surfaces';

type EmptyStateProps = {
  onStartBlank: () => void;
  onLoadDemo: () => void;
  busy?: boolean;
};

type Choice = {
  title: string;
  description: string;
  tint: SectionTintKey;
  icon: ReactNode;
};

const CHOICES: readonly Choice[] = [
  {
    title: 'Start a blank case',
    description: 'Creates a private space for your situation.',
    tint: 'actions',
    icon: <ListChecksIcon />,
  },
  {
    title: 'Load flood demo',
    description: 'Opens a sample case so you can see the workflow.',
    tint: 'records',
    icon: <FolderIcon />,
  },
  {
    title: 'Review before deciding',
    description: 'You review every proposed plan before it becomes active.',
    tint: 'review',
    icon: <ClipboardCheckIcon />,
  },
];

function ChoiceList() {
  return (
    <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none' }}>
      {CHOICES.map((choice) => (
        <Box
          component="li"
          key={choice.title}
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 1.75,
            py: 2,
            borderTop: '1px solid',
            borderColor: 'divider',
            '&:last-of-type': { pb: 0 },
          }}
        >
          <IconTile tint={choice.tint}>{choice.icon}</IconTile>
          <Box sx={{ minWidth: 0, flex: '1 1 auto' }}>
            <Typography variant="body1" sx={{ fontWeight: 650, lineHeight: 1.35, mb: 0.25 }}>
              {choice.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {choice.description}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}

export function EmptyState({ onStartBlank, onLoadDemo, busy = false }: EmptyStateProps) {
  return (
    <Paper
      component="section"
      elevation={0}
      aria-labelledby="empty-state-heading"
      sx={{ containerType: 'inline-size', overflow: 'hidden' }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr)',
          '@container (min-width: 52rem)': {
            gridTemplateColumns: 'minmax(0, 1.25fr) minmax(18rem, 0.75fr)',
          },
        }}
      >
        <Stack
          spacing={2.5}
          sx={{
            p: { xs: 3, sm: 5, md: 6 },
            justifyContent: 'center',
            alignItems: 'flex-start',
          }}
        >
          <Typography component="p" variant="overline" color="text.secondary">
            Private recovery workspace
          </Typography>
          <Typography
            component="h2"
            variant="h2"
            id="empty-state-heading"
            sx={{
              fontSize: { xs: '2.25rem', sm: '3rem' },
              lineHeight: 1.05,
              fontWeight: 400,
              letterSpacing: '-0.02em',
              textWrap: 'balance',
            }}
          >
            Choose how to begin
          </Typography>
          <Typography
            component="p"
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: '46ch', fontSize: '1.0625rem', textWrap: 'pretty' }}
          >
            Start a private case for your situation. If you want to see the flow first, load the sample
            flood case.
          </Typography>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            sx={{ width: { xs: '100%', sm: 'auto' }, pt: 1 }}
          >
            <Button
              type="button"
              variant="contained"
              onClick={onStartBlank}
              disabled={busy}
              sx={{ minWidth: 200, minHeight: 48 }}
            >
              Start a blank case
            </Button>
            <Button
              type="button"
              variant="outlined"
              onClick={onLoadDemo}
              disabled={busy}
              sx={{ minWidth: 200, minHeight: 48 }}
            >
              Load flood demo
            </Button>
          </Stack>

          <Typography component="p" variant="body2" color="text.secondary" sx={{ maxWidth: '52ch' }}>
            Stored only in this browser. No account is required, and you can delete it any time.
          </Typography>
        </Stack>

        <Box
          component="aside"
          aria-labelledby="start-control-heading"
          sx={{
            p: { xs: 3, sm: 4 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            bgcolor: 'background.default',
            borderTop: '1px solid',
            borderColor: 'divider',
            '@container (min-width: 52rem)': {
              borderTop: 'none',
              borderLeft: '1px solid',
              borderLeftColor: 'divider',
            },
          }}
        >
          <Box sx={{ mb: 2 }}>
            <Typography
              component="h3"
              variant="h3"
              id="start-control-heading"
              sx={{ fontFamily: 'var(--mend-font-display)', fontSize: '1.375rem', fontWeight: 500, mb: 0.5 }}
            >
              What each choice does
            </Typography>
            <Typography component="p" variant="body2" color="text.secondary" sx={{ maxWidth: '38ch' }}>
              Both options keep planning visible and under your control.
            </Typography>
          </Box>
          <ChoiceList />
        </Box>
      </Box>
    </Paper>
  );
}
