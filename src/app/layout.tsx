import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Weekend Explorer",
  description: "AI-powered weekend road trip discovery planner"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
