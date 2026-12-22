# 임채승의 개발 기록

[blog.ll3.kr](https://blog.ll3.kr) · Next.js App Router, React, MDX, Tailwind CSS. Cloudflare Pages에 `out/`을 정적 배포합니다.

## 실행

```sh
bun install --frozen-lockfile
bun dev
```

기본 주소는 `http://localhost:3000`입니다. `.env.local.example`의 사이트 주소, 작성자, 분석 도구 설정은 선택 사항입니다. 글을 읽거나 빌드할 때 Notion 토큰은 필요 없습니다.

## 글 작성

`content/<slug>/index.mdx`를 만듭니다. 폴더 이름이 `/blog/<slug>/`의 주소가 됩니다. 기존 폴더는 대소문자까지 그대로 두세요. MDX는 서버에서 코드로 실행되므로 검토한 로컬 파일만 사용하세요.

```mdx
---
title: "테스트 한 건을 읽는 방법"
description: "테스트 파일에서 메타데이터와 본문을 분리합니다."
publishedAt: "2026-03-11"
tags: [Rust, JavaScript]
category: "연구 노트"
series: "Rust로 JavaScript 엔진 이해하기"
seriesOrder: 4
draft: true
---

## 파일 구조

본문을 Markdown으로 작성합니다.

<Figure src="/media/example.png" alt="메타데이터와 본문의 경계" />
```

- `title`, `description`, `publishedAt`은 필수입니다. `id`는 생략하면 폴더 이름을 사용합니다. 기존 Notion 글은 원래 ID를 유지합니다.
- `draft: true`인 글은 홈, 검색, 상세 경로, RSS, 사이트맵, OG 생성 대상에서 빠집니다. 공개하려면 본문 검토 후 `draft`를 제거하세요.
- 연재는 `series` 이름으로 묶입니다. `seriesOrder`가 있는 글을 먼저 순서대로 보여주고 나머지는 발행일순으로 정렬합니다.
- 측정한 결과가 있는 글은 `result`에 `label`, `before`, `after`를 적습니다. 홈의 대표 타일과 글 머리말이 같은 기준선으로 전후를 보여줍니다. 본문에 이미 적은 수치만 쓰고, 앞뒤 단위는 같은 계열이어야 합니다.
- 사진과 도표는 `public/media/`에 둡니다. `Figure`는 확대와 캡션을 지원합니다. 표, 목록, 코드 블록은 Markdown 문법을 사용합니다. `##`와 `###`는 목차에 표시됩니다. 이전한 글의 `<a id="..." />`는 기존 링크를 위한 앵커입니다.
- 글 전용 시각화는 `components/blog/ArticleFigures.tsx`에서 정의하고 `components/blog/ArticleBody.tsx`에 등록합니다. 원문에 없는 측정값을 추가하지 않습니다.

```yaml
result:
  label: "배포 시간"
  before: "13분"
  after: "6분 39초"
```

## 검증 및 빌드

```sh
bun run type-check
bun lint
bun test
bun run build
bun start
```

`bun run build`는 공유 이미지, RSS, 정적 페이지 순으로 생성합니다. 생성된 파일은 직접 편집하지 않습니다. 배포 설정은 빌드 명령 `bun run build`, 출력 디렉터리 `out`입니다.

`data/`는 이전 전 메타데이터 백업입니다. `build-data`와 `download-images`는 예전 Notion 백업용 명령으로, 현재 빌드에는 사용하지 않습니다. 이전 범위와 확인이 필요한 원고는 [이전 기록](docs/content-migration.md)을 참고하세요.

## License

MIT
