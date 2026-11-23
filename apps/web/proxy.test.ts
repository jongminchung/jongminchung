import { afterEach, describe, expect, it } from "vite-plus/test";
import { isInternalPath, requestSite } from "./start/request";

function request(host: string, headers: Record<string, string> = {}) {
  return new Request(`http://${host}/en`, { headers: { host, ...headers } });
}

describe("멀티사이트 요청 라우팅", () => {
  const nodeEnv = process.env.NODE_ENV;
  const localSite = process.env.JAMIE_LOCAL_SITE;

  afterEach(() => {
    restoreEnvironmentVariable("NODE_ENV", nodeEnv);
    restoreEnvironmentVariable("JAMIE_LOCAL_SITE", localSite);
  });

  it("Host와 Vercel preview 도메인을 사이트에 연결함", () => {
    expect(requestSite(request("jamie.kr"))).toBe("home");
    expect(requestSite(request("tech.jamie.localhost:3000"))).toBe("tech");
    expect(requestSite(request("invest.jamie.kr"))).toBe("invest");
    expect(requestSite(request("jongminchung-web-git-docs.vercel.app"))).toBe(
      "tech",
    );
  });

  it("개발 loopback에서 사이트 선택을 적용함", () => {
    Reflect.set(process.env, "NODE_ENV", "development");
    process.env.JAMIE_LOCAL_SITE = "invest";
    expect(requestSite(request("localhost:3000"))).toBe("invest");
    expect(requestSite(request("tech.jamie.localhost:3000"))).toBe("tech");
  });

  it("위조된 전달 헤더를 사용하지 않음", () => {
    expect(
      requestSite(
        request("unknown.example", {
          "x-forwarded-host": "tech.jamie.kr",
          "x-jamie-site": "tech",
        }),
      ),
    ).toBeNull();
  });

  it("이전 내부 경로를 차단하고 공개 이미지를 허용함", () => {
    for (const pathname of [
      "/sites/tech/ko",
      "/home/en",
      "/tech/ko",
      "/invest/en",
    ]) {
      expect(isInternalPath(pathname)).toBe(true);
    }
    expect(isInternalPath("/tech/articles/ddd.png")).toBe(false);
  });
});

function restoreEnvironmentVariable(name: string, value: string | undefined) {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}
