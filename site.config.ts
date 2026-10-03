export const siteConfig = {
  title: process.env.NEXT_PUBLIC_AUTHOR_NAME || "임채승",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME || "임채승",
  description:
    "개발자 임채승의 개발 기록. 제품 상태와 실패 흐름, 성능 문제 재현, 실제 배포까지 확인한 판단과 배움을 공유합니다.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ogImage: "/og-image.jpg",
  links: {
    github: "https://github.com/loopy-lim",
  },
} as const;

export type SiteConfig = typeof siteConfig;
