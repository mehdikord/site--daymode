"use client";

import { DirectionProvider } from "@base-ui/react/direction-provider";
import { CartProvider } from "@/lib/cart";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <DirectionProvider direction="rtl">
      <CartProvider>{children}</CartProvider>
    </DirectionProvider>
  );
}
