"use client";

import { AuthProvider } from "./auth";
import { StoreProvider } from "./store";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <StoreProvider>{children}</StoreProvider>
    </AuthProvider>
  );
}
