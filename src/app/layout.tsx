import type { Metadata, Viewport } from "next";
import { Vazirmatn, Bodoni_Moda } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Toaster } from "@/components/ui/sonner";

const vazir = Vazirmatn({
  variable: "--font-vazir",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://daymode.ir"),
  title: {
    default: "دی مد | Day Mode — گالری پوشاک زنانه، گرگان",
    template: "%s | دی مد",
  },
  description:
    "دی مد، گالری و بورس پوشاک زنانه در گرگان: هودی، نیم‌زیپ، دورس، تیشرت و کراپ، بافت، کاپشن، جاگر و لگ با ارسال سریع به سراسر ایران، خرید اقساطی و پرداخت امن.",
  keywords: ["دی مد", "Day Mode", "پوشاک زنانه", "هودی زنانه", "دورس", "جاگر", "لگ", "بورس پوشاک گرگان"],
};

export const viewport: Viewport = {
  themeColor: "#0d0907",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={`${vazir.variable} ${bodoni.variable} dark h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Providers>
          <SmoothScroll />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <Toaster position="bottom-left" dir="rtl" richColors={false} />
        </Providers>
      </body>
    </html>
  );
}
