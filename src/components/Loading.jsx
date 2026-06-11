import { Box, CircularProgress, Typography } from '@mui/material';

export default function Loading({ message = 'Loading...' }) {
  return (
    <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="60vh">
      <CircularProgress size={48} />
      <Typography mt={2} color="text.secondary">{message}</Typography>
    </Box>
  );
}