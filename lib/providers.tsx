"use client";

import { AuthProvider } from "./auth";
import { StoreProvider } from "./store";
import { ContentProvider } from "./content";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <StoreProvider>
        <ContentProvider>{children}</ContentProvider>
      </StoreProvider>
    </AuthProvider>
  );
}
