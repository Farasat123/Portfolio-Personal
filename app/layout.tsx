import type { Metadata } from "next";
import { JetBrains_Mono, Sora } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Syed Farasat Abbas | MERN Stack Developer",
  description:
    "Portfolio of Syed Farasat Abbas, a MERN Stack Developer and Machine Learning Enthusiast building scalable web and AI-powered solutions.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Syed Farasat Abbas | MERN Stack Developer",
    description:
      "Modern developer portfolio showcasing full-stack, AI/ML, and product engineering expertise.",
    url: "https://example.com",
    siteName: "Syed Farasat Abbas Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Syed Farasat Abbas | MERN Stack Developer",
    description:
      "MERN Stack Developer and Machine Learning Enthusiast building modern digital experiences.",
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
      className={`${sora.variable} ${jetBrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-transparent text-slate-900 dark:text-slate-100">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
