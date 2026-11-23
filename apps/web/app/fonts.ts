import type { Locale } from "#lib/content-contracts";

const localeFontClassNames = {
  en: "font-pretendard-latin",
  ko: "font-pretendard-dynamic",
} as const satisfies Readonly<Record<Locale, string>>;

/** locale route에서 glyph별 Pretendard dynamic subset을 활성화함 */
export function localeFontClassName(locale: Locale): string {
  return localeFontClassNames[locale];
}

/** locale route가 공유하는 dynamic subset stylesheet 경로임 */
export const pretendardStylesheetHref =
  "/fonts/pretendard-variable/dynamic-subset.css";
