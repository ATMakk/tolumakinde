import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Tolu Makinde | Full-Stack Software Engineer",
  description:
    "5+ yearsarchitecting scalable full-stack applications, enterprise fintech systems, e-commerce platforms, and real-time solutions.",
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");var theme=(t==="light"||t==="dark")?t:"dark";var el=document.documentElement;el.setAttribute("data-theme",theme);el.style.colorScheme=theme;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-page text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
