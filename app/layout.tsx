import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Sora } from "next/font/google";
import { profile } from "./data/portfolio";
import { siteUrl } from "./lib/site";
import { Providers } from "./providers";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const title = `${profile.name} | Software Engineer & MERN Stack Developer`;
const description =
  "Syed Farasat Abbas is a Software Engineer specializing in full-stack MERN web development (React, Next.js, Node.js) and AI/ML applications. View experience, projects and certifications.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    "Syed Farasat Abbas",
    "Software Engineer",
    "MERN Stack Developer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "AI/ML",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: `${profile.name} Portfolio`,
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7f9" },
    { media: "(prefers-color-scheme: dark)", color: "#090c12" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  image: `${siteUrl}${profile.image}`,
  jobTitle: "Software Engineer",
  description: profile.intro,
  email: `mailto:${profile.email}`,
  sameAs: [profile.socials.github],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Sukkur IBA University" },
  knowsAbout: ["Full Stack Web Development", "MERN Stack", "React", "Next.js", "Node.js", "Machine Learning"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${jetBrainsMono.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available so reveal animations never hide content for no-JS visitors */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-bg text-fg">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
