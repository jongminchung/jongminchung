# Markdown으로 글 작성하기

저장소 루트에서 작업한다. 글마다 한국어와 영어 파일을 같은 상대 경로에 두고, 두 파일의 이름을 맞춘다.

| 종류        | 파일 위치                                             | 시작점                                                                                                |
| ----------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 기술 블로그 | `apps/web/content/tech/blog/{ko,en}/<slug>.md`        | [블로그 예시](../../docs/runbooks/write-blog.md)로 시작하고 초안은 `publicationStatus: draft`로 둔다. |
| 기술 문서   | `apps/web/content/tech/docs/{ko,en}/<분류>/<slug>.md` | `tech/docs/templates`에서 문서 유형별 예시를 고르고 해당 폴더의 `meta.json` 순서를 확인한다.          |
| 투자 노트   | `apps/web/content/invest/{ko,en}/notes/<slug>.md`     | `invest/templates`의 예시를 사용한다.                                                                 |

1. 예시의 제목, 설명, 날짜, 태그와 글별 필드를 실제 내용으로 바꾼다. 공개된 글의 파일명을 바꾸면 기존 링크도 점검한다.
2. 본문은 Markdown으로 쓰고 시뮬레이션은 아래처럼 선언한다. 그림을 실행하지 않아도 핵심을 이해할 수 있도록 결과를 문장으로 남긴다.

   ```markdown
   ## 요청의 흐름

   인증을 통과한 요청만 처리 단계로 넘어갑니다.

   ::simulation{type="flow" steps="요청|인증|처리|응답"}
   ```

3. `vp run @jongminchung/web#dev`로 두 언어의 본문과 Lit 애니메이션을 확인한다.
4. `vp run @jongminchung/web#build`로 메타데이터와 링크를 검사하고 공개 페이지를 생성한다. 기존 시뮬레이션을 사용하는 글에는 컴포넌트 import나 라우트 등록이 필요 없다. `.source`와 `.output`은 빌드가 다시 생성한다.

Tech Blog·Docs·Invest Note에서 같은 문법을 사용한다. 기존 bold·인용문·Callout은 그대로 동작한다.

## 형광펜

```markdown
문제의 핵심은 :mark[실행 시간이 아니라 대기 시간]입니다.

:mark[가장 중요한 한 문장입니다.]
```

`mark`는 빌드 시 공유 `Highlight`로 연결한다. 별도 import나 색상 class는 필요 없다. 밝은/어두운 테마와 강제 색상 모드를 지원하고, 여러 줄에서도 줄마다 배경이 이어진다. `**bold**`는 중요도, `:mark[구절]`는 독자가 다시 찾을 구절에 사용한다. `==문장==`은 지원하지 않는다.

한 문단 전체보다 짧은 구절이나 한 문장을 강조한다. 색을 보지 못해도 내용이 전달되도록 문장 자체에 의미를 담는다. `mark`가 화면 낭독기에서 별도로 안내된다고 가정하지 않는다.

## GitHub 방식 알림

```markdown
> [!NOTE]
> 이 설정은 프로젝트 전체에 적용됩니다.

> [!TIP]
> 변경 전에 `vp run check`로 현재 상태를 확인하세요.

> [!IMPORTANT]
> 먼저 기존 설정을 백업하세요.

> [!WARNING]
> 실행 중인 작업이 중단될 수 있습니다.

> [!CAUTION]
> 이 명령은 데이터를 삭제합니다. 복구 가능 여부를 먼저 확인하세요.
```

표식은 인용문의 첫 줄에 대문자로 단독 작성한다. ko 경로에서는 참고·팁·중요·주의·경고, en 경로에서는 Note·Tip·Important·Warning·Caution 제목을 표시한다. 아이콘과 제목이 색상의 의미를 보완한다. 정적 본문이므로 `role="note"`를 사용하며, 스크린 리더의 읽기를 중단하는 live alert는 사용하지 않는다.

여러 문단, 링크, 목록, 코드도 넣을 수 있다.

````markdown
> [!TIP]
> 다음 순서로 확인합니다.
>
> 1. [설정 문서](/ko/docs)를 확인합니다.
> 2. 검사를 실행합니다.
>
> ```sh
> vp run check
> ```
````

일반 `>` 인용문, 코드 안의 표식, 알 수 없는 `[!OTHER]`는 변환하지 않는다. 알림은 필요한 위치에 한 개씩 쓰고 연속·중첩 사용을 피한다. 제목을 지정하려면 `:::callout{title="요약" type="info"}`로 열고 `:::`로 닫는다.

## 읽기 UX 개선 기준

- 도입부에서 독자가 얻는 결과와 필요한 사전 지식을 짧게 설명한다. 모든 글에 새 요약 UI를 강제하지 않는다.
- 소제목은 실제 질문이나 작업 단위로 작성하고, 긴 절은 의미가 바뀌는 지점에서 나눈다. 현재 목차와 제목 링크를 활용한다.
- 주장은 본문에 두고, 보충 정보는 각주·알림으로 옮긴다. 핵심 결론을 접힌 영역 안에 숨기지 않는다.
- 표에는 비교 기준과 단위를, 그림에는 독자가 확인할 지점을 설명하는 캡션을 둔다. 모바일에서는 페이지가 아닌 표·코드 영역 안에서 가로 스크롤하게 한다.
- 링크는 “여기”보다 목적지가 드러나는 문구로 작성한다. 외부 링크의 새 창 안내는 사이트 전체 링크 정책과 함께 검토한다.
- 글자 크기 조절이나 읽기 폭 설정은 실제 긴 글의 사용자 피드백을 확인한 뒤 도입한다. 기존 목차·각주 미리보기·맨 위 이동·코드 복사와 중복된 도구를 추가하지 않는다.

문법 기준: [GitHub alerts](https://docs.github.com/ko/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#alerts).

## 시뮬레이션

본문에서 개념을 설명한 뒤 빈 줄로 구분해 선언한다. 원문에는 JSX, import, 스크립트를 넣지 않는다.

```markdown
::simulation{type="pagination" rows="20" page-size="5"}

::simulation{type="cache"}

::simulation{type="flow" steps="요청|인증|처리|응답"}
```

페이지 크기는 1~10이며 전체 행은 페이지 크기의 세 배 이상, 최대 500개다. 흐름은 두 단계 이상을 `|`로 구분한다. 한영 문서는 같은 모델을 쓰고 단계 이름은 해당 언어로 작성한다. 조작 없이도 결론이 본문에 드러나야 한다.

[글별 모델과 사용 예](../../docs/web/visualizations.md)를 참고한다. 새 모델은 `visualizations/models.ts`에 계산과 문구를 추가하고 `visualizations/element.ts`에서 표시한다. 모델 계산은 DOM과 독립적으로 테스트한다.

## 읽기 블록

중첩 블록은 바깥쪽의 콜론 수를 더 많이 쓴다. 아래 예시는 쇼케이스와 같은 원문이다.

### 부연 설명 접기

```markdown
::::details

:::summary

왜 요청 식별자를 저장하나요?

:::

같은 요청을 다시 받았을 때 이미 처리한 결과를 반환하기 위해서입니다.

- 처리한 요청의 식별자를 저장합니다.
- 자세한 정의는 [멱등성](#showcase-ko-glossary-idempotency)을 확인하세요.

::::
```

### 용어 정의와 이동 링크

```markdown
자세한 정의는 [멱등성](#showcase-ko-glossary-idempotency).

::::glossary

:::term{id="showcase-ko-glossary-idempotency"}

멱등성

:::

:::definition

같은 작업을 여러 번 수행해도 한 번 수행한 것과 같은 결과가 되는 성질입니다.

:::

:::term

재시도

:::

:::definition

실패하거나 응답을 받지 못한 작업을 다시 요청하는 것입니다.

:::

::::
```

### 코드 강조·줄 번호·설명

````markdown
:::::code-example

```ts title="request-key.ts" lineNumbers
const userId = "reader";
const requestId = "request-1";
const key = userId + ":" + requestId; // [!code highlight]
```

::::code-notes

:::code-note{lines="1–2행"}
사용자와 요청의 식별자를 준비합니다.

:::

:::code-note{lines="3행"}

두 값을 연결해 :mark[사용자별 요청]을 구분합니다. 실제 구현에서는
만료와 동시성도 처리해야 합니다.

:::

::::

:::::
````

### 변경 전·후 비교와 diff

````markdown
::::comparison{title="요청 키의 변경"}

:::comparison-item{title="변경 전"}

사용자 식별자만 사용하면 서로 다른 요청도 같은 요청으로 취급할 수 있습니다.

```ts title="before.ts"
const key = userId;
```

:::

:::comparison-item{title="변경 후"}

사용자와 요청 식별자를 함께 사용하면 요청 단위를 구분할 수 있습니다.

```ts title="after.ts"
const key = userId + ":" + requestId;
```

:::

::::

:::::code-example

```ts title="key-change.ts"
const key = userId; // [!code --]
const key = userId + ":" + requestId; // [!code ++]
```

:::::
````

### 예제·반례

```markdown
::::comparison{title="재시도의 조건"}

:::comparison-item{title="예제: 같은 요청을 재전송"}

같은 요청 식별자를 보내 이미 처리한 결과를 돌려받습니다.

:::

:::comparison-item{title="반례: 매번 새 식별자를 생성"}

서버가 서로 다른 요청으로 인식하므로 중복 처리를 막을 수 없습니다.

:::

::::
```

### 예상 결과·확인 절차

````markdown
:::expected-result{title="예상 결과와 확인 방법"}

```text title="예상 요청 키"
reader:request-1
```

1. 같은 요청은 같은 키를 생성하는지 확인합니다.
2. 다른 요청은 다른 키를 생성하는지 확인합니다.

:::
````
