import type { ReactNode, Ref } from 'react';
import { Box, Paper, Stack, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import { sectionSurfaceSx, SECTION_TONES, toneColor, type SectionTintKey } from '../styles/surfaces';

type IconTileProps = {
  tint: SectionTintKey;
  children: ReactNode;
  size?: number;
};

/**
 * Quiet icon mark: a hairline-framed square with a monoline glyph in the
 * section's tone. Decorative; every use sits beside a text label.
 */
export function IconTile({ tint, children, size = 36 }: IconTileProps) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        width: size,
        height: size,
        flex: '0 0 auto',
        display: 'grid',
        placeItems: 'center',
        borderRadius: '8px',
        border: '1px solid',
        borderColor: 'divider',
        color: toneColor(SECTION_TONES[tint]),
        '& svg': { width: Math.round(size * 0.5), height: Math.round(size * 0.5) },
      }}
    >
      {children}
    </Box>
  );
}

type SectionCardProps = {
  id: string;
  tint: SectionTintKey;
  icon: ReactNode;
  title: string;
  titleSx?: SxProps<Theme>;
  meta?: ReactNode;
  headingRef?: Ref<HTMLHeadingElement>;
  tabIndex?: number;
  sx?: SxProps<Theme>;
  children: ReactNode;
};

export function SectionCard({
  id,
  tint,
  icon,
  title,
  titleSx,
  meta,
  headingRef,
  tabIndex,
  sx,
  children,
}: SectionCardProps) {
  const headingId = `${id}-heading`;

  return (
    <Paper
      component="section"
      id={id}
      elevation={0}
      aria-labelledby={headingId}
      tabIndex={tabIndex}
      sx={[sectionSurfaceSx, ...(Array.isArray(sx) ? sx : [sx])] as SxProps<Theme>}
    >
      <Stack spacing={2.5}>
        <Box
          component="header"
          sx={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            columnGap: 1.5,
            rowGap: 1,
            pb: 2,
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              display: 'grid',
              placeItems: 'center',
              color: toneColor(SECTION_TONES[tint]),
              '& svg': { width: 20, height: 20 },
            }}
          >
            {icon}
          </Box>
          <Typography
            component="h2"
            variant="h2"
            id={headingId}
            ref={headingRef}
            tabIndex={headingRef ? -1 : undefined}
            sx={[
              { mr: 'auto', outlineOffset: 4 },
              ...(titleSx ? (Array.isArray(titleSx) ? titleSx : [titleSx]) : []),
            ] as SxProps<Theme>}
          >
            {title}
          </Typography>
          {meta ? (
            <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
              {meta}
            </Box>
          ) : null}
        </Box>
        {children}
      </Stack>
    </Paper>
  );
}
