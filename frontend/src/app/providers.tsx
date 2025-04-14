// app/providers.tsx
"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { CursosProvider } from "./context/CursoContext";
import { queryClient } from "./lib/react-query";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <CursosProvider>{children}</CursosProvider>
    </QueryClientProvider>
  );
}
