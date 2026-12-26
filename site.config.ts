export const siteConfig = {
  title: process.env.NEXT_PUBLIC_AUTHOR_NAME || "임채승",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME || "임채승",
  headline: "만들면서 배웁니다.",
  description:
    "임채승(loopy)의 개발 블로그. 프론트엔드에서 시작해 JavaScript 런타임과 시스템이 동작하는 원리를 직접 구현하고 실험하며 배운 것을 씁니다.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://blog.ll3.kr",
  ogImage: "/og-image.jpg",
  links: {
    github: "https://github.com/loopy-lim",
  },
} as const;

export type SiteConfig = typeof siteConfig;
