type Measurement = [label: string, value: number, formatted: string];

const comparisons: Record<string, { title: string; values: Measurement[] }> = {
  memory: {
    title: "Flutter 앱의 메모리 피크",
    values: [
      ["변경 전", 1500, "1.5 GB"],
      ["이미지 리사이징만 적용", 1100, "약 1.1 GB"],
      ["캐시 정책과 모니터링 적용 후", 700, "700 MB"],
    ],
  },
  pipeline: {
    title: "캐시 없이 실행한 전체 CI/CD 파이프라인",
    values: [
      ["변경 전", 780, "약 13분"],
      ["Bun 전환과 빌드 최적화 후", 399, "약 6분 39초"],
    ],
  },
};

export function Comparison({ name }: { name: string }) {
  const { title, values } = comparisons[name];
  return (
    <figure className="border-y py-6">
      <figcaption className="mb-6 font-bold">{title}</figcaption>
      {values.map(([label, value, formatted], index) => (
        <div key={label} className="mt-5 text-sm">
          <div className="flex items-baseline justify-between gap-3">
            <span>{label}</span>
            <b className="shrink-0 tabular-nums">{formatted}</b>
          </div>
          <div aria-hidden="true" className="bg-surface-alt mt-2 h-4">
            <div
              className={
                index === values.length - 1
                  ? "bg-accent h-full"
                  : "chart-hatch h-full"
              }
              style={{ width: `${(100 * value) / values[0][1]}%` }}
            />
          </div>
        </div>
      ))}
    </figure>
  );
}

export function RunnerFlow() {
  return (
    <figure className="border-y py-5 text-sm">
      <figcaption className="mb-3 font-bold">
        테스트 한 건을 판정하는 순서
      </figcaption>
      {["메타데이터 확인", "파싱", "실행"].map((step, i) => (
        <div
          key={step}
          className="grid grid-cols-[2fr_3fr] items-baseline gap-3 border-t py-3"
        >
          <b>
            {i + 1}. {step}
          </b>
          <span>
            {
              [
                "지원하지 않는 조건이면 건너뛰어요.",
                "파싱 오류가 예상된 테스트라면 이 단계에서 결과를 비교해요.",
                "실행 결과와 예상한 오류를 비교해 통과 여부를 결정해요.",
              ][i]
            }
          </span>
        </div>
      ))}
    </figure>
  );
}
