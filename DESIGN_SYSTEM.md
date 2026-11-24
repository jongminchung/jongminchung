# 디자인 시스템

`apps/web`은 Material UI와 Material Icons를 사용한다. `@jongminchung/ui`는 공용 MUI 테마, 라이트·다크 토큰, Tailwind 진입점과 `cn`을 제공한다. 화면에 필요한 문구, 상태, 레이아웃과 동작은 앱에서 관리한다.

## 컴포넌트

MUI 컴포넌트는 해당 서브패스에서 직접 가져온다. 공통 기본값은 `packages/ui/src/lib/material-theme.ts`에서, 제품별 배치와 스타일은 사용 위치에서 정의한다.

```tsx
import Button from "@mui/material/Button";

<Button variant="outlined" className="min-h-11 px-4">
  문서 보기
</Button>;
```

`className`은 컴포넌트 루트에 적용한다. Dialog와 같은 컴포넌트의 내부 요소는 `slotProps`에서 지정한다. [Material UI와 Tailwind CSS v4 통합](https://mui.com/material-ui/integrations/tailwindcss/tailwindcss-v4/)

## 테마와 CSS

`apps/web/components/ThemeProvider.tsx`는 `StyledEngineProvider enableCssLayer`와 공용 MUI 테마를 연결한다. MUI와 Tailwind는 `data-theme`에 따라 같은 CSS 변수를 읽는다. 사이트별 테마 선택은 기존 저장 키에 기록한다.

CSS 레이어 순서는 `theme, base, mui, components, utilities`다. Tailwind 유틸리티로 MUI의 기본 스타일을 조정할 수 있다. 각 사이트는 `@source`로 적용할 경로를 명시하고 TanStack Start의 `head().links`를 통해 CSS를 로드한다. [TanStack Start CSS 스타일링](https://tanstack.com/start/latest/docs/framework/react/guide/css-styling) · [Tailwind 통합](https://tanstack.com/start/latest/docs/framework/react/guide/tailwind-integration)

공용 토큰은 `packages/ui/src/styles/theme.css`에서 라이트와 다크 값을 정의하고 `tokens.css`에서 Tailwind에 연결한다. 앱의 배경과 글꼴 등 사이트별 값은 `apps/web/app/theme.css`에 둔다.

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
