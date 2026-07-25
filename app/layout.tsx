import type { Metadata } from "next";
import "./globals.css";

import { Toaster } from "@/components/ui/sonner";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "Pulse Desk | Real-Time Customer Support",
  description: "Real-Time Customer Support",
  icons: {
    icon: "/pulseDeskFav.png",
    shortcut: "/pulseDeskFav.png",
    apple: "/pulseDeskFav.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          {children}
          <Toaster position="top-right" richColors />
        </Providers>
      </body>
    </html>
  );
}
