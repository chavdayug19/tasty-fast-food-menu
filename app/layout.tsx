import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tasty Fastfood — Good food, good mood",
  description:
    "Discover Tasty Fastfood and browse our menu in English or Gujarati.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
