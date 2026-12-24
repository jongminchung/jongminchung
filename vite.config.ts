import { defineConfig } from "vite-plus";

export default defineConfig({
  lint: {
    // Oxlint의 공식 권장 기본값을 오류로 적용함
    // 나쁜 예: if (value = nextValue)처럼 조건식에서 값을 대입함
    // 좋은 예: if (value === nextValue)처럼 비교 의도를 명시함
    categories: {
      correctness: "error",
      suspicious: "warn",
    },
    plugins: ["eslint", "typescript", "unicorn", "oxc", "import", "react", "jsx-a11y"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    options: {
      typeAware: true,
    },
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      "unicorn/prefer-module": "error",
      "typescript/no-require-imports": "error",
      "eslint/no-restricted-globals": ["error", "module", "exports"],
      "import/no-default-export": "error",
      "react/react-in-jsx-scope": "off",
      "react/rules-of-hooks": "error",
      "react/exhaustive-deps": "error",

      // 재할당하지 않는 binding은 변경 가능성을 노출하지 않도록 const로 고정함
      // 나쁜 예: let count = items.length
      // 좋은 예: const count = items.length
      "eslint/prefer-const": "error",

      // any는 이후 접근의 타입 검사를 모두 우회하므로 경계 타입이나 type guard를 사용함
      // 나쁜 예: (window as any).hostApi
      // 좋은 예: Window 인터페이스를 확장하고 window.hostApi를 사용함
      "typescript/no-explicit-any": "error",

      // void callback에 Promise를 직접 전달하면 rejection 처리 계약이 사라질 수 있음
      // 나쁜 예: <button onClick={save}>저장</button>
      // 좋은 예: <button onClick={() => void save()}>저장</button>
      "typescript/no-misused-promises": "error",

      // 공용 form component도 native control처럼 label 연결 여부를 검사함
      // 나쁜 예: <label>이름<Input /></label>에서 Input을 control로 인식하지 못함
      // 좋은 예: <label htmlFor="name">이름</label><Input id="name" />를 검사함
      "jsx-a11y/label-has-associated-control": [
        "error",
        {
          controlComponents: ["Checkbox", "Input", "RadioGroupItem", "Select", "Textarea"],
        },
      ],

      // 이름이 있는 스크롤 region은 키보드 사용자가 내용을 탐색하도록 focus를 허용함
      // 나쁜 예: <div tabIndex={0}>처럼 의미와 이름 없이 focus를 추가함
      // 좋은 예: <section role="region" aria-label="코드" tabIndex={0}>를 사용함
      "jsx-a11y/no-noninteractive-tabindex": ["error", { roles: ["tabpanel", "region"] }],

      // role=group에 fieldset을 강제하는 제안은 form이 아닌 UI group의 의미를 바꿀 수 있음
      // 허용 예: <div role="group" aria-label="편집기 도구">...</div>
      // 금지 예: <div role="button">...</div>는 다른 권장 접근성 규칙이 계속 차단함
      "jsx-a11y/prefer-tag-over-role": "off",
    },
    ignorePatterns: [
      "**/node_modules",
      "**/.next",
      "**/.output",
      "apps/web/start/routeTree.gen.ts",
      "**/dist",
      "**/coverage",
      // content/*.md와 material source에서 재생성되므로 생성기와 typecheck로 검증함
      "apps/web/generated/**",
      "apps/web/public/search/**",
    ],
    overrides: [
      {
        // Tooling, Markdown declarations, and the server page loader consume default exports.
        files: [
          "**/*.config.{ts,js,mts,mjs}",
          "apps/web/start/server.ts",
          "apps/web/app/**/page.tsx",
          "apps/web/app/**/sitemap.ts",
        ],
        rules: { "import/no-default-export": "off" },
      },
    ],
  },
  fmt: {
    // 프런트엔드 소스와 YAML은 공통 EditorConfig 폭을 사용함.
    printWidth: 80,
    overrides: [
      {
        files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts,css,html,vue,yml,yaml}"],
        options: { tabWidth: 2, printWidth: 100 },
      },
    ],
    sortImports: { newlinesBetween: false },
    sortPackageJson: false,
    sortTailwindcss: {
      stylesheet: "./packages/ui/src/styles/globals.css",
      functions: ["cn"],
    },
    ignorePatterns: [
      ".git/",
      ".husky/_/",
      "coverage/",
      "dist/",
      "build/",
      "node_modules/",
      // 원본 예: apps/web/app/** → 생성물 예: apps/web/.next/**
      "**/.next/",
      "apps/web/start/routeTree.gen.ts",
      // Preserve content directives and exact source copied from reading samples.
      "apps/web/content/**/*.md",
      "apps/web/fixtures/reading/**/*.md",
      // 원본 예: app/** → 생성물 예: .output/** 또는 .wxt/**
      "**/.output/",
      "**/.wxt/",
      // 원본 예: content/*.md·components/materials/topics/** → 생성물 예: generated/*.json·registry.tsx
      "apps/web/generated/",
      // 원본 예: content/*.md → 생성물 예: public/search/ko.json
      "apps/web/public/search/",
      // 공식 Pretendard 스타일시트는 font-assets.json의 해시를 유지함.
      "apps/web/public/fonts/pretendard-variable/dynamic-subset.css",
      // 원본 예: tests/*.spec.ts → 실행 산출물 예: playwright-report/**·test-results/**·rebased/**
      "playwright-report/",
      "test-results/",
      "rebased/",
    ],
  },
  test: {
    include: [".agents/skills/generate-article-image/scripts/**/*.test.ts"],
    testTimeout: 60000,
  },
});
