import type { Metadata } from "next";

export const metadata: Metadata = { title: "Responses", robots: { index: false, follow: false } };

export default function ResponsesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
