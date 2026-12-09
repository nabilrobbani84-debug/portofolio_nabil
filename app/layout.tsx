import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import StarCursor from "@/components/StarCursor";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Preloader from "@/components/Preloader";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { IntroProvider } from "@/components/IntroProvider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://portofolio-nabil-six.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#F5F5F7" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Nabil Robbani — Software Engineer & Creative Developer",
  description:
    "Personal portfolio of Nabil Robbani, Informatics Engineering graduate from STT Terpadu Nurul Fikri. Full-stack web applications, backend systems, and interactive 3D interfaces built with Next.js, React, Three.js, Laravel, and Go.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Nabil Robbani — Software Engineer & Creative Developer",
    description:
      "Selected full-stack engineering case studies, interactive 3D web laboratories, and backend architectures by Nabil Robbani.",
    images: [{ url: "/hero-nabil-reveal.jpg", width: 1376, height: 768, alt: "Nabil Robbani portrait" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nabil Robbani — Software Engineer & Creative Developer",
    description:
      "Full-stack software engineering, 3D web architecture, and selected projects by Nabil Robbani.",
    images: ["/hero-nabil-reveal.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nabil Robbani",
  jobTitle: "Software Engineer",
  email: "mailto:nabilrobbani6@gmail.com",
  url: siteUrl,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sekolah Tinggi Teknologi Terpadu Nurul Fikri",
  },
  sameAs: [
    "https://github.com/nabilrobbani84-debug",
    "https://linkedin.com/in/nabilrobbani",
    "https://www.instagram.com/bilrbn/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var storedTheme = localStorage.getItem('portfolio_theme');
                  if (storedTheme === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                  var storedLang = localStorage.getItem('portfolio_lang');
                  if (storedLang === 'en' || storedLang === 'id') {
                    document.documentElement.lang = storedLang;
                  }
                } catch (e) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <noscript>
          <style>{`[data-scroll-reveal]{opacity:1 !important;transform:none !important;clip-path:none !important;}`}</style>
        </noscript>
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>
          <LanguageProvider>
            <IntroProvider>
              <Preloader />
              <StarCursor />
              {children}
              <WhatsAppFloat />
            </IntroProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
