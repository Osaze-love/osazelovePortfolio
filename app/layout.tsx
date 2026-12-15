import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import "./globals.css";
import { DevChunkRecovery } from "@/components/dev/DevChunkRecovery";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "Love osaze — Developer Quest",
  description:
    "Portfolio of Love osaze — full stack developer (Next.js, React, TypeScript, .NET).",
  icons: {
    icon: [
      { url: "/myselfnew.png", type: "image/png", sizes: "32x32" },
      { url: "/myselfnew.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/myselfnew.png", type: "image/png" }],
    shortcut: ["/myselfnew.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="dark h-full overflow-hidden"
      style={{ colorScheme: "dark" }}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Root layout: global font stylesheet (avoids next/font dev/build flakiness) */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        {/* Matches aiseidahor.com: Satoshi + Space Grotesk body, Syne display */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@400..800&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/myselfnew.png" type="image/png" />
        <link rel="apple-touch-icon" href="/myselfnew.png" />
      </head>
      <body className="font-body antialiased h-full overflow-hidden">
        <ThemeProvider attribute="class" forcedTheme="dark" enableSystem={false}>
          <DevChunkRecovery />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}