import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/caveat";
import "./globals.css";
import { wish } from "@/content/wish";

export const metadata: Metadata = {
  title: `Happy New Year ${wish.year}, ${wish.friend.name}`,
  description: `A New Year wish made for ${wish.friend.name}.`,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0b0826" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${GeistSans.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
