import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIOCHEF — The Ultimate Global Cooking Learning Platform",
  description: "The world's most comprehensive cooking encyclopedia, culinary school, and recipe database. Explore every cuisine, master every technique, discover every dish from every country on Earth.",
  keywords: ["cooking", "recipes", "cuisine", "culinary", "world food", "cooking school", "techniques", "global cuisine"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
