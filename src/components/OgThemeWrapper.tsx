'use client';

import type { ReactNode } from 'react';
import { ThemeProvider, useOgUI } from '@og-ui/react';

export function OgThemeWrapper({ children }: { children: ReactNode }) {
  useOgUI();

  return (
    <ThemeProvider theme="clean" mode="light">
      {children}
    </ThemeProvider>
  );
}
