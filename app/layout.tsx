import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Live Digital Marketing Course | Velearn",
  description:
    "Learn Digital Marketing through live online sessions with AI-powered tools, real projects, and mentor guidance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
