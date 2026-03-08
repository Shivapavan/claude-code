import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Claude Project",
  description: "Next.js app with Anthropic Claude integration",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
