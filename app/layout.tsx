import "./globals.css";
import { siteConfig } from "@/site.config";
import { WebsiteJsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollIndicator } from "@/components/layout/ScrollIndicator";
import TopLoader from "@/components/layout/TopLoader";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { themeInitScript } from "@/lib/theme";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";

export const metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.title}`,
  },
  description: siteConfig.description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  keywords: [
    "임채승",
    "기술 블로그",
    "loopy",
    "프론트엔드",
    "JavaScript 엔진",
    "Rust",
    "React",
    "Next.js",
    "Flutter",
    "성능 최적화",
    "CI/CD",
    "트러블슈팅",
  ],
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.title,
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/images/og/default.jpg",
        width: 1200,
        height: 630,
        alt: siteConfig.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/images/og/default.jpg"],
  },
  alternates: {
    canonical: siteConfig.url,
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <WebsiteJsonLd
          name={siteConfig.title}
          description={siteConfig.description}
          url={siteConfig.url}
          author={siteConfig.author}
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="bg-foreground text-background fixed top-3 left-6 z-[200] -translate-y-24 rounded-lg px-4 py-3 text-sm focus:translate-y-0"
        >
          본문으로 건너뛰기
        </a>
        <GoogleAnalytics
          gaId={process.env.NEXT_PUBLIC_GA_ID}
          gtmId={process.env.NEXT_PUBLIC_GTM_ID}
        />
        <TopLoader />
        <ScrollIndicator />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main id="main-content" tabIndex={-1} className="w-full flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
