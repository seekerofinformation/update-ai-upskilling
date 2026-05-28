import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Onboarding PoC Chat",
  description: "Chat UI for agentic onboarding PoC"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
