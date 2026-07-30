import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Balloran | Gym, Spa & the Blue Lounge",
    template: "%s | Balloran",
  },
  description:
    "مساحة متكاملة للعافية تجمع الحركة والاسترخاء والمسبح في قلب دمشق.",
  icons: {
    icon: "/balloran/logo-balloran.jpg",
    shortcut: "/balloran/logo-balloran.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
