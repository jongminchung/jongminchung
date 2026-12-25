import { expect, test } from "@playwright/test";

test("같은 언어 경로에서 도메인별로 미리 생성한 문서를 제공한다", async ({ request }) => {
  for (const [host, site] of [
    ["jamie.localhost", "home"],
    ["tech.jamie.localhost", "tech"],
    ["invest.jamie.localhost", "invest"],
  ] as const) {
    const headers = { Host: host + ":3100" };
    const url = "http://localhost:3100/ko";
    const response = await request.get(url, { headers });
    expect(response.status()).toBe(200);
    expect(response.headers()["x-page-render"]).toBe("static");
    expect(response.headers()["content-language"]).toBe("ko");
    expect(response.headers()["set-cookie"]).toContain("=ko;");
    expect(response.headers()["x-content-type-options"]).toBe("nosniff");
    expect(await response.text()).toContain('data-site="' + site + '"');
    const head = await request.head(url, { headers });
    expect(head.headers()["x-page-render"]).toBe("static");
    expect(await head.body()).toHaveLength(0);
  }
});
test("검색 조건과 언어 선택 요청은 Start가 처리한다", async ({ request }) => {
  const headers = { Host: "tech.jamie.localhost:3100", "Accept-Language": "en" };
  for (const path of ["/", "/ko?page=2"]) {
    const response = await request.get("http://localhost:3100" + path, {
      headers,
      maxRedirects: 0,
    });
    expect(response.status()).toBe(path === "/" ? 307 : 200);
    expect(response.headers()["x-page-render"]).toBeUndefined();
  }
});
