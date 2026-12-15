# 블로그 본문 이전 기록

## 원본과 범위

- `data/blog.json`의 기존 식별자, 발행일, 슬러그를 기준으로 `https://blog.ll3.kr/blog/<slug>/`의 공개 본문을 대조했다. Notion 원본이나 비공개 블록을 가져온 것은 아니다. 기존 Notion 데이터와 `data/` 백업은 변경하지 않았다.
- 본문이 있는 17편을 `content/<slug>/index.mdx`로 옮겼다. 제목이 잘려 있던 Rust 2주차는 본문을 읽고 부제와 요약을 새로 썼다. 정글 회고, 행사 후기 등은 문단과 소제목을 중심으로 정리했다. 공개 HTML에서 확인할 수 없는 접힌 블록이나 미지원 블록은 복구 여부를 보장하지 않는다.
- `useSyncExternalStore`는 공개 경로에서 HTTP 404가 반환됐고 로컬 백업에는 본문이 없다. 제목, 요약, 발행일, ID, 태그만 `draft: true`로 보존했다. Notion 내보내기 원고와 첨부 파일을 확인한 뒤 같은 폴더에 원문을 넣고 공개 여부를 결정한다.
- 편집 전 공개 페이지에서 코드 블록 19개, 표 4개, 링크 27개, 동영상 2개, 소제목 136개를 대조했다. 기존 소제목 ID는 별도 앵커로 보존했다. 확대용 복제 태그를 제외한 이미지 9곳에는 서로 다른 파일 8개가 쓰였다. 원본 파일을 `public/media/`에 보관했다. 장식용 표지 대신 글별 공유 이미지를 생성한다.

## 기술 편집과 남은 확인 사항

- Flutter: [ImageCache API](https://api.flutter.dev/flutter/painting/ImageCache-class.html)에 맞춰 `maximumSize`와 `maximumSizeBytes`를 구분하고, 디코딩된 픽셀 데이터 계산과 앱 메모리 피크를 분리했다. 200 MiB 상한의 캐시를 500 MiB 기준으로 검사하는 예제는 모순을 명시하고 제외했다. 실제 앱에서 어떤 지표와 임계치를 사용했는지는 원 작성자 확인이 필요하다.
- CI/CD: 단계별 절감 시간의 합과 전체 실행 시간 차이가 달라 기여율은 제외했다. 각 GitHub Actions 캡처의 개별 작업 시간은 본문 요약 수치와 분리했다. 코드 블록의 GitHub Actions 표현식도 바로잡았다. 이 글과 Flutter 글의 수치는 당시 원문 기록이며 새로 재측정하지 않았다.
- React: [useState](https://react.dev/reference/react/useState), [useMemo](https://react.dev/reference/react/useMemo), [use](https://react.dev/reference/react/use)에 맞춰 초기화와 호출 범위를 다듬었다. 같은 이름으로 변수를 중복 선언한 예제는 두 코드 블록으로 나눴다. Fiber의 렌더링 작업과 자바스크립트 실행을 구분했다.
- 네트워크: [RFC 9293 §3.5](https://www.rfc-editor.org/rfc/rfc9293.html#section-3.5)에 맞춰 SYN과 ACK의 순서 번호를 구분했다. `listen`과 `accept`, EOF 설명을 다듬었다. 원본 손그림은 그대로 두었다.
- Rust: 초판 러너가 지원한 제한된 범위를 유지하고, 예상 오류와 실제 결과를 비교하는 단계를 설명했다. 실제 러너 및 외부 프로젝트의 코드를 다시 실행한 것은 아니다.
