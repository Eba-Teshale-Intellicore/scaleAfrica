
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Manrope } from "next/font/google";

import { Toaster } from "sonner";
import "./globals.css";
import Providers from "./providers";
import { ThemeProvider } from "@/components/ui/theme/theme-provider";
import ShaderGradientBg from "@/components/ui/background/shader-gradient";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: "Scale Africa",
  description: "Discover African projects. Build what comes next.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`h-full antialiased`}
    >
      <body className={`${inter.variable} ${manrope.variable} min-h-full flex flex-col`}>
        <ShaderGradientBg/>
        <ThemeProvider>
          <Providers>
            {children}
            <Toaster position="top-right" richColors />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
