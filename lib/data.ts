export interface CaseStudy {
  id: string;
  company: string;
  name: string;
  summary: string;
  period: string;
  role: string;
  tech: string[];
  problem: string;
  approach: string[];
  solution: string[];
  results: Array<
    | { label: string; before: string; after: string }
    | { label: string; value: string }
  >;
  learnings: string;
  links?: { demo?: string; blog?: string };
}

// Keep the public summary aligned with the supplied portfolio and article body.
export const postDescriptionOverrides: Record<string, string> = {
  "node-to-bun-cicd-pipeline-optimization":
    "Bun 전환과 Docker 캐시 전략으로 CI/CD 실행 시간을 13분에서 6분 39초로 줄인 과정과 검증 기준을 정리했습니다.",
};

// Content adapted from the resume and portfolio supplied on 2026-10-03.
export const resume = {
  basics: {
    name: "임채승",
    label: "개발자",
    email: "cotmd6203@naver.com",
    github: "https://github.com/loopy-lim",
    shortSummary: "복잡한 상태를, 명확한 사용자 경험으로",
    summary: "상태와 실패 조건을 나누고, 실제 환경에서 결과를 확인합니다.",
    about:
      "React·TypeScript와 Next.js, Flutter 환경에서 복잡한 비즈니스 요구사항을 제품 UI의 상태와 사용자 흐름으로 구조화해 왔습니다. 문제 조건을 재현해 원인을 나누고, 구현 뒤 같은 기기와 빌드·배포 경로에서 결과를 확인합니다.",
  },
  principles: [
    {
      title: "화면과 행동을 먼저 정합니다",
      description:
        "서버 상태를 화면에 그대로 옮기기보다, 상태마다 보여줄 화면과 허용할 행동을 나눕니다. 실패 이후 사용자가 무엇을 할 수 있는지까지 구현 기준으로 정리합니다.",
      evidence:
        "당근 신규 상품에서 이용·결제 상태를 UI 행동으로 나누고, 구매 가능 확인부터 환불·마감까지 약 10단계의 실패 지점을 정의했습니다.",
    },
    {
      title: "문제가 난 조건을 재현합니다",
      description:
        "같은 기기와 행동 순서, 동일한 빌드 경로에서 로그와 수치를 비교합니다. 환경이 달라져 원인과 수정 효과가 섞이지 않도록 확인 조건을 고정합니다.",
      evidence:
        "Flutter OOM은 Crashlytics와 DevTools로 같은 기기에서 비교했고, Next.js SDK 빌드는 GitHub Issue와 빌드 성공 기록으로 확인했습니다.",
    },
    {
      title: "실제 배포까지 확인합니다",
      description:
        "로컬에서 코드가 통과한 시점으로 완료를 판단하지 않습니다. 반복 검사를 도구에 옮기고 테스트 결과, 배포 상태와 운영팀 피드백을 함께 확인합니다.",
      evidence:
        "Bun 전환은 pre-merge 테스트와 CI/CD 실행 시간으로, oxlint·oxfmt 전환은 기본 브랜치 반영으로 완료를 확인했습니다.",
    },
  ],
  skills: {
    main: ["React", "TypeScript", "Next.js", "Flutter", "GraphQL / Relay"],
    experienced: [
      "제품 상태 모델링",
      "Server Actions / Result",
      "다운샘플링 / LRU 캐시",
      "결제·이벤트 실패 흐름",
    ],
    tooling: [
      "Crashlytics",
      "Flutter DevTools",
      "GitHub Issue",
      "oxlint / oxfmt",
    ],
    deploy: ["Bun", "Docker", "GitHub Actions", "PM2"],
  },
  keyAchievements: [
    {
      title: "배포 피드백 단축",
      before: "13분",
      after: "6분 39초",
      metric: "약 49% 단축",
      tool: "CI/CD · Bun",
      description:
        "운영 중인 네 프로젝트를 점진적으로 전환하고 pre-merge 검사를 추가했습니다. 같은 적용 범위의 배포 후 장애는 0건이었습니다.",
    },
    {
      title: "Flutter 메모리 개선",
      before: "1.5GB",
      after: "700MB",
      metric: "약 53% 감소",
      tool: "Flutter · DevTools",
      description:
        "같은 저사양 기기에서 이미지 캐시 누적을 재현하고, 다운샘플링·LRU 캐시·임계치 정리로 OOM 크래시를 해소했습니다.",
    },
    {
      title: "화상 인터뷰 출시",
      before: "0 → 1",
      after: "14일",
      metric: "구현부터 배포까지",
      tool: "Next.js · Result",
      description:
        "UI·API·에러 케이스를 먼저 정리한 뒤 기능 구현부터 배포까지 담당했습니다. 운영팀 피드백으로 반복 업무 절감을 확인했습니다.",
    },
  ],
  experience: [
    {
      company: "당근",
      position: "Frontend Engineer Intern",
      period: "2026.05 - 2026.08",
      description:
        "신규 상품의 상태와 사용자 흐름, 엔터프라이즈 운영 내역과 Frontend 개발 도구 전환에 참여했습니다.",
      highlights: [
        "신규 상품의 이용·결제·진행률·공개·환불·마감 조건을 화면 상태와 행동 가능 여부로 나눠 React·TypeScript·GraphQL/Relay 구현에 반영했습니다.",
        "구매 가능 확인부터 환불·마감까지 약 10단계 퍼널을 정의하고, 성공·실패 지표의 누락 위험과 오류 유형을 나눠 이벤트 요구사항과 검증 포인트를 남겼습니다.",
        "엔터프라이즈 내역을 예산 추가·회수·사용으로 나누고 월 단위 조회, 지점 선택, 페이지네이션과 예외 기준을 정리했습니다. 구현·배포에 참여하고 실제 진입 경로와 확인 방법을 팀에 공유했습니다.",
        "복수 Frontend 프로젝트의 lint·format을 ESLint·Prettier에서 oxlint·oxfmt로 전환했습니다. 로컬·CI 검사 차이와 포맷 기준을 정리하고 기본 브랜치에 반영했습니다.",
      ],
    },
    {
      company: "세븐픽쳐스",
      position: "Software Engineer",
      period: "2025.08 - 2026.03",
      description:
        "제품 개발과 성능 문제 재현, CI/CD 개선, 화상 인터뷰 서비스의 구현·배포를 담당했습니다.",
      highlights: [
        "npm/yarn에서 Bun으로 점진 전환하고 Docker 3-stage 병렬 빌드·캐시와 pre-merge 테스트를 적용했습니다. GitHub Actions 실행 시간을 13분에서 6분 39초로 줄였고, 같은 전환 범위의 배포 후 장애 0건을 확인했습니다.",
        "외부 화상 도구와 피드백을 연결하던 반복 업무를 줄이기 위해 Next.js 인터뷰 서비스를 구현부터 배포까지 담당했습니다. Server Actions + Result로 오류 흐름을 일원화하고 착수 후 14일에 출시했습니다.",
        "저사양 기기의 Flutter OOM을 같은 기기·시나리오에서 재현했습니다. 이미지 다운샘플링·LRU 캐시·임계치 선제 정리로 앱 메모리를 1.5GB에서 700MB로 낮추고 OOM 크래시 해소를 확인했습니다.",
      ],
    },
    {
      company: "버즈빌",
      position: "Frontend Intern",
      period: "2025.01 - 2025.04",
      description:
        "Next.js 15의 SDK 번들 실패 원인을 추적하고 빌드·배포 차단을 해소했습니다.",
      highlights: [
        "Turbopack에서 SDK 번들이 실패하는 원인을 GitHub Issue로 추적했습니다.",
        "Webpack 폴백 구성을 적용한 뒤 빌드 성공 기록으로 배포 차단 해소를 확인했습니다.",
      ],
    },
  ],
  caseStudies: [
    {
      id: "product-state",
      company: "당근",
      name: "신규 상품 상태 모델링",
      summary: "화면·CTA·이벤트가 같은 상태를 읽도록",
      period: "2026.05 - 2026.08",
      role: "Frontend Engineer Intern",
      tech: ["React", "TypeScript", "GraphQL / Relay"],
      problem:
        "기존 상품과 결제·이용 상태가 달라 UI와 로직을 그대로 재사용할 수 없었습니다. 상태가 섞이면 잘못된 CTA, 결제 승인 상태 오판과 이벤트 누락이 함께 발생할 수 있었습니다.",
      approach: [
        "서버 값을 렌더링 조건문에 직접 연결하기보다 도메인 상태에서 화면 상태·행동 가능 여부로 이어지는 계약을 먼저 정리했습니다.",
        "이용권·결제·진행률·공개·환불·마감 조건을 분리하고, 결제를 준비·결제창·승인·활성화 단계로 나눴습니다.",
      ],
      solution: [
        "GraphQL/Relay 기반 구현 참여 범위에서 React·TypeScript로 화면 상태와 CTA 규칙을 반영했습니다.",
        "약 10단계 퍼널의 실패 위치·오류 유형을 나눠 이벤트 요구사항과 검증 포인트를 남겼습니다. 성공·실패·취소 지표의 누락 위험도 함께 확인했습니다.",
      ],
      results: [
        { label: "퍼널", value: "약 10단계" },
        { label: "결과", value: "예외 화면 기준 정립" },
      ],
      learnings:
        "상태는 렌더링 분기에서 끝나지 않습니다. CTA와 실패 대응, 분석 이벤트가 같은 도메인 계약을 읽어야 운영에서 원인을 추적할 수 있습니다.",
    },
    {
      id: "cicd",
      company: "세븐픽쳐스",
      name: "Bun·CI/CD 전환",
      summary: "운영 중인 네 프로젝트를 점진적으로 전환",
      period: "2026.02",
      role: "Software Engineer",
      tech: ["Bun", "Docker", "GitHub Actions"],
      problem:
        "CI/CD 실행에 13분이 걸려 작은 변경도 배포 결과를 확인하는 비용이 컸습니다. 운영 중인 네 프로젝트의 호환성과 배포 안정성을 함께 지켜야 했습니다.",
      approach: [
        "Bun 벤치마크와 프로젝트별 호환성을 확인한 뒤 점진적 전환을 선택했습니다.",
        "설치·이미지 빌드·배포 단계를 나눠 병목과 실패 범위를 좁혔습니다.",
      ],
      solution: [
        "npm/yarn을 Bun으로 전환하고 Docker 3-stage 병렬 빌드와 캐시 레이어 재사용을 적용했습니다.",
        "GCloud Action을 갱신하고 GitHub Actions에 pre-merge 테스트를 추가해 실행 시간과 배포 상태를 함께 확인했습니다.",
      ],
      results: [
        { label: "실행 시간", before: "13분", after: "6분 39초" },
        { label: "단축률", value: "약 49%" },
        { label: "해당 전환 범위의 배포 후 장애", value: "0건" },
      ],
      learnings:
        "속도 개선과 호환성 확인을 같은 완료 조건으로 묶었습니다. 프로젝트별로 바꾸며 실패 범위를 작게 유지했습니다.",
      links: { blog: "/blog/node-to-bun-cicd-pipeline-optimization/" },
    },
    {
      id: "flutter-oom",
      company: "세븐픽쳐스",
      name: "Flutter OOM 디버깅",
      summary: "문제가 난 기기에서 다시 쌓이는 조건을 제한",
      period: "2025.11",
      role: "Software Engineer",
      tech: ["Flutter", "Crashlytics", "DevTools", "LRU cache"],
      problem:
        "저사양 기기의 채팅방 진입 시 앱이 종료됐습니다. 일시적인 캐시 삭제로 끝내기보다 원본 이미지가 스크롤 중 누적되는 경로를 찾아야 했습니다.",
      approach: [
        "같은 기기와 행동 순서를 고정하고 Crashlytics 로그·반복 재현·DevTools 프로파일링을 대조했습니다.",
        "입력 이미지 크기, 캐시 보존량과 정리 시점을 각각 제한하기로 했습니다.",
      ],
      solution: [
        "표시 크기에 맞춘 이미지 다운샘플링, LRU 캐시 정책과 메모리 임계치 기반 선제 정리를 적용했습니다.",
        "같은 조건에서 변경 전후 메모리를 비교하고, Crashlytics로 같은 흐름의 크래시가 다시 발생하는지 별도로 확인했습니다.",
      ],
      results: [
        { label: "앱 메모리", before: "1.5GB", after: "700MB" },
        { label: "감소율", value: "약 53%" },
        { label: "저사양 기기", value: "OOM 크래시 해소" },
      ],
      learnings:
        "캐시를 한 번 비우는 것보다 다시 쌓이는 조건을 제한하는 것이 중요했습니다. 수치 감소와 실제 크래시 해소를 나눠 확인했습니다.",
      links: { blog: "/blog/flutter-oom-troubleshooting/" },
    },
    {
      id: "interview",
      company: "세븐픽쳐스",
      name: "화상 인터뷰 시스템",
      summary: "성공·실패 계약부터 14일 출시까지",
      period: "2025.10 - 2025.12",
      role: "Software Engineer",
      tech: ["Next.js", "Server Actions", "Result", "PM2"],
      problem:
        "외부 화상 도구와 인터뷰 피드백을 연결하는 반복 업무가 흩어져 있었습니다. 짧은 일정 안에 구현·배포와 운영팀이 사용할 실패 대응 경로를 갖춰야 했습니다.",
      approach: [
        "UI·API·에러 케이스를 먼저 문서화하고 성공 결과와 실패 오류 형식을 정리했습니다.",
        "Server Actions + Result 패턴으로 화면마다 흩어질 수 있는 오류 흐름을 일원화했습니다.",
      ],
      solution: [
        "Next.js로 기능을 구현하고 PM2로 배포했습니다. 로그·장애 대응·보안·알림·기기·네트워크 확인을 배포 후 체크리스트로 연결했습니다.",
        "출시 후 인터뷰 편집·검사·합격 처리와 탈락자·중복 신청 취소 스케줄러까지 후속 업무의 자동화 범위를 넓혔습니다.",
      ],
      results: [
        { label: "구현부터 출시까지", value: "14일" },
        { label: "확인 기준", value: "배포 상태·운영팀 피드백" },
      ],
      learnings:
        "짧은 일정일수록 결과·오류 형식과 배포 확인을 하나의 완료 조건으로 묶어야 했습니다.",
    },
    {
      id: "enterprise",
      company: "당근",
      name: "엔터프라이즈 운영 내역",
      summary: "개발·QA가 같은 예외 기준을 읽도록",
      period: "2026.05 - 2026.08",
      role: "Frontend Engineer Intern",
      tech: ["React", "TypeScript"],
      problem:
        "본사 예산으로 운영되는 지점에서는 기존 사용 내역 화면을 그대로 재사용할 수 없었습니다.",
      approach: [
        "내역을 예산 추가·회수·사용으로 나누고 월 단위 조회와 지점 선택을 함께 정리했습니다.",
      ],
      solution: [
        "페이지네이션과 예외를 개발·QA가 같은 기준으로 읽도록 정리하고 구현·배포에 참여했습니다.",
        "배포 후 실제 진입 경로와 확인 방법을 팀에 공유했습니다.",
      ],
      results: [{ label: "완료 범위", value: "구현·배포 참여" }],
      learnings:
        "화면 조건뿐 아니라 팀이 같은 경로로 이슈를 재현할 수 있는 확인 방법을 남겼습니다.",
    },
    {
      id: "frontend-tools",
      company: "당근",
      name: "Frontend 개발 도구 전환",
      summary: "로컬·CI의 검사 기준을 함께 정리",
      period: "2026.05 - 2026.08",
      role: "Frontend Engineer Intern",
      tech: ["oxlint", "oxfmt", "CI"],
      problem:
        "복수 Frontend 프로젝트의 검사 도구를 전환하며 로컬·CI 실행 차이와 포맷 기준을 함께 정리해야 했습니다.",
      approach: [
        "기존 ESLint·Prettier 검사와 실행 시간·포맷 기준을 비교했습니다.",
      ],
      solution: [
        "lint·format을 oxlint·oxfmt로 전환하고 로컬·CI의 검사 차이를 정리했습니다.",
      ],
      results: [{ label: "완료 확인", value: "기본 브랜치 반영" }],
      learnings:
        "도구를 설치한 시점이 아니라 실제 검사 경로와 기본 브랜치 반영을 확인한 시점을 완료로 판단했습니다.",
    },
    {
      id: "sdk-build",
      company: "버즈빌",
      name: "Next.js 15 SDK 빌드 복구",
      summary: "번들 실패 원인부터 배포 차단 해소까지",
      period: "2025.01 - 2025.04",
      role: "Frontend Intern",
      tech: ["Next.js 15", "Turbopack", "Webpack"],
      problem: "Turbopack에서 SDK 번들이 실패해 빌드와 배포가 차단됐습니다.",
      approach: [
        "GitHub Issue로 원인을 추적하고 빌드 경로에서 실패 조건을 확인했습니다.",
      ],
      solution: [
        "Webpack 폴백 구성을 적용하고 빌드 성공 기록으로 결과를 확인했습니다.",
      ],
      results: [{ label: "결과", value: "빌드·배포 차단 해소" }],
      learnings:
        "도구의 도입 여부보다 실제 배포 경로에서 성공하는 조건을 확인하는 데 집중했습니다.",
    },
  ] satisfies CaseStudy[],
  education: [
    {
      school: "전남대학교",
      degree: "소프트웨어공학과 / 공과대학",
      period: "2018.03 - 2024.08",
    },
  ],
  certifications: [{ name: "OPIc IM2 (영어)" }],
  military: {
    service: "공군 806기 병장 만기전역",
    role: "인터넷 / 인트라넷 개발병",
  },
};
