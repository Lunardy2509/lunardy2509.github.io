// File: app/layout.tsx
import type React from "react";
import "./globals.css";

export const metadata = {
  title: "Ferdinand Lunardy — IC Design Engineer | Digital & Analog Layouts",
  description:
    "Graduate student & computer engineer specializing in IC digital and analog layouts. Portfolio of hardware projects, IC designs, and iOS applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased selection:bg-circuit selection:text-background">
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon_io/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/favicon_io/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/favicon_io/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#07090e" />
      </head>
      <body className="bg-background text-foreground min-h-screen">
        {children}
      </body>
    </html>
  );
}
