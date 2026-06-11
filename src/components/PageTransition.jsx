import { useEffect, useState } from 'react';
import { Box } from '@mui/material';

/**
 * Lightweight, dependency-free route transition wrapper.
 * Usage: <PageTransition key={location.pathname}>...</PageTransition>
 */
export default function PageTransition({ children }) {
  const [state, setState] = useState('enter'); // enter | entered

  useEffect(() => {
    setState('enter');
    const t = setTimeout(() => setState('entered'), 220);
    return () => clearTimeout(t);
  }, []);

  return (
    <Box
      className={
        state === 'enter'
          ? 'bbx-page bbx-page--enter'
          : 'bbx-page bbx-page--entered'
      }
      sx={{ width: '100%' }}
    >
      {children}
    </Box>
  );
}

