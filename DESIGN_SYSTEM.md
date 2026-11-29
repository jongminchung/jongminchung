# 디자인 시스템

`@jongminchung/ui`는 Base UI 기반 shadcn/ui 컴포넌트, Lucide 아이콘을 쓰는 공용 UI, 라이트·다크 토큰과 `cn`을 제공한다. `apps/web`은 이를 조합해 Home·Tech·Invest의 화면, 문구, 라우팅과 동작을 구현한다.

## 컴포넌트

공용 컴포넌트는 공개 서브패스에서 직접 가져온다. 색상과 상호작용 상태는 의미 토큰과 공용 variant로 표현한다. 화면의 배치와 반응형 간격은 사용 위치에서 지정한다.

```tsx
import { Button } from "@jongminchung/ui/components/button";
import { FolderOpen } from "lucide-react";

<Button variant="outline">
  <FolderOpen aria-hidden="true" data-icon="inline-start" />
  파일 열기
</Button>;
```

Base UI의 `render`로 Trigger와 버튼을 합성한다. 메뉴·선택·검색 항목은 각각의 Group 안에 두고, Dialog와 Sheet에는 제목을 제공한다. 폼은 `FieldGroup`과 `Field`를 사용하며 오류 상태는 `data-invalid`와 `aria-invalid`로 전달한다. [shadcn/ui 컴포넌트 문서](https://ui.shadcn.com/docs/components)

공용 UI는 `packages/ui`의 `base-nova` 설정으로 관리한다. 공식 레지스트리의 컴포넌트를 추가하거나 비교할 때 아래 명령으로 변경 위치와 차이를 먼저 확인한다. 로컬 API와 접근성 계약을 검토해 필요한 변경을 병합한다.

```sh
pnpm dlx shadcn@latest info --json -c packages/ui
pnpm dlx shadcn@latest add @shadcn/button --dry-run -c packages/ui
pnpm dlx shadcn@latest add @shadcn/button --diff -c packages/ui
```

## 테마와 CSS

`next-themes`가 사이트별 저장 키와 문서의 `data-theme`를 동기화한다. `packages/ui/src/styles/theme.css`는 두 테마의 의미 토큰 값을 정의하고 `tokens.css`는 `@theme inline`으로 Tailwind v4 유틸리티를 연결한다. `globals.css`는 공용 소스를, 각 사이트의 CSS는 해당 화면의 소스를 `@source`로 등록한다. 앱의 배경과 글꼴은 `apps/web/app/theme.css`에서 정의한다. [Tailwind CSS 테마 변수](https://tailwindcss.com/docs/theme)

## 검증

```sh
pnpm --filter @jongminchung/ui run typecheck
pnpm --filter @jongminchung/web run build
pnpm run check
pnpm --filter @jongminchung/web run test:e2e
```

Playwright로 라이트·다크, 모바일 레이아웃, 키보드 탐색과 오버레이의 초점 복원을 확인한다. 디자인 변경으로 달라진 스크린샷을 검토한 뒤 기준 이미지를 갱신한다.

## Penpot

`penpot.json`은 Penpot 파일과 공용 색상 토큰 소스를 연결한다. `pnpm --silent run penpot:tokens`로 라이트·다크 토큰을 내보낸다. 지정된 Penpot 파일을 열고 MCP를 활성화한 뒤 `pnpm run penpot:check`로 색상 값을 확인한다. `pnpm run penpot:sync-tokens`는 지정된 파일의 기존 토큰 세트에 CSS 색상을 반영한다.
