import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ByteDraft — Creative Studio",
  description: "Soft aesthetic space for ideas.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
