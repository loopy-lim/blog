import { Experience } from '@/components/Experience';
import { Metadata } from 'next';
import { siteConfig } from '@/site.config';

export const metadata: Metadata = {
  title: 'Experience',
  description: '경력 및 업무 이력',
  openGraph: {
    title: `Experience | ${siteConfig.title}`,
    description: '경력 및 업무 이력',
    url: `${siteConfig.url}/experience/`,
    siteName: siteConfig.title,
    locale: 'ko_KR',
    type: 'website',
    images: [
      {
        url: '/images/og/default.jpg',
        width: 1200,
        height: 630,
        alt: siteConfig.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Experience | ${siteConfig.title}`,
    description: '경력 및 업무 이력',
    images: ['/images/og/default.jpg'],
  },
  alternates: {
    canonical: `${siteConfig.url}/experience/`,
  },
};

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <Experience />
    </main>
  );
}
