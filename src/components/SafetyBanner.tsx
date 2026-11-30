import { Box, Typography } from '@mui/material';
import { ShieldAlertIcon } from './icons';

export function SafetyBanner() {
  return (
    <Box
      component="aside"
      role="note"
      aria-label="Safety boundary"
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 1.5,
        px: { xs: 2, sm: 2.5 },
        py: 2,
        borderRadius: '10px',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Box
        aria-hidden="true"
        sx={{ color: 'error.main', pt: '1px', flex: '0 0 auto', '& svg': { width: 20, height: 20 } }}
      >
        <ShieldAlertIcon />
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', rowGap: 0.25 }}>
        <Typography component="p" variant="body2" sx={{ fontWeight: 650 }}>
          For recovery after immediate danger.
        </Typography>
        <Typography component="p" variant="body2" color="text.secondary" sx={{ maxWidth: '80ch' }}>
          This tool helps organize recovery tasks after immediate danger has passed. It is not
          emergency, legal, medical, financial, insurance, or benefits advice. If you are in danger,
          contact local emergency services.
        </Typography>
      </Box>
    </Box>
  );
}
