'use client';

import { SessionProvider } from 'next-auth/react';
import { ReduxProvider } from '@/redux/provider';
import { Toaster } from 'react-hot-toast';

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <SessionProvider>
      <ReduxProvider>
        {children}
        <Toaster position='top-right' />
      </ReduxProvider>
    </SessionProvider>
  );
}
