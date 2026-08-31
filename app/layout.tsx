import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Streaming AI Chat — FE-06",
  description: "FlyRank AI Internship — FE-06 Streaming AI Chat Interface",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="h-full antialiased">{children}</body>
    </html>
  );
}
