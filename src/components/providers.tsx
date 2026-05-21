"use client";

import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#111114",
            border: "1px solid #1C1C21",
            color: "#F2F2F2",
          },
        }}
      />
    </SessionProvider>
  );
}
