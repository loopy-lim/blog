import { About } from "@/components/About";
import { KeyAchievements } from "@/components/KeyAchievements";
import { Skills } from "@/components/Skills";
import { Background } from "@/components/Background";
import { Contact } from "@/components/Contact";
import { siteConfig } from "@/site.config";
import type { Metadata } from "next";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";

export const metadata: Metadata = {
  title: "소개",
  description: `${siteConfig.author}에 대해 알아보세요. 일하는 방식, 경력과 주요 작업을 함께 소개합니다.`,
  openGraph: {
    title: `소개 | ${siteConfig.title}`,
    description: `${siteConfig.author}에 대해 알아보세요. 일하는 방식, 경력과 주요 작업을 함께 소개합니다.`,
    url: `${siteConfig.url}/about/`,
    siteName: siteConfig.title,
    locale: "ko_KR",
    type: "profile",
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
    title: `소개 | ${siteConfig.title}`,
    description: `${siteConfig.author}에 대해 알아보세요. 일하는 방식, 경력과 주요 작업을 함께 소개합니다.`,
    images: ["/images/og/default.jpg"],
  },
  alternates: {
    canonical: `${siteConfig.url}/about/`,
  },
};

export default function AboutPage() {
  return (
    <div>
      <About />
      <KeyAchievements />
      <Experience embedded />
      <div className="page-width">
        <div className="section-dots" aria-hidden="true" />
      </div>
      <Projects embedded />
      <Skills />
      <Background />
      <Contact />
    </div>
  );
}
