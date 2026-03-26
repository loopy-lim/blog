import { Projects } from '@/components/Projects';
import { Metadata } from 'next';
import { siteConfig } from '@/site.config';

export const metadata: Metadata = {
  title: 'Projects',
  description: '프로젝트 사례와 성과',
  openGraph: {
    title: `Projects | ${siteConfig.title}`,
    description: '프로젝트 사례와 성과',
    url: `${siteConfig.url}/projects/`,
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
    title: `Projects | ${siteConfig.title}`,
    description: '프로젝트 사례와 성과',
    images: ['/images/og/default.jpg'],
  },
  alternates: {
    canonical: `${siteConfig.url}/projects/`,
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <Projects />
    </main>
  );
}
