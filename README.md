# ATD hub — aitrenddaily.kr 프로필 링크 자료실

`@aitrenddaily.kr` 인스타 프로필 링크에 걸 **AI·대학생 생산성 자료실** 정적 사이트입니다.
릴스·블로그에 나온 프롬프트와 체크리스트를 카드로 모아 두고, 카드를 누르면 **빈칸을 채워 완성한 프롬프트**를 바로 복사할 수 있습니다.

- 라이브: https://largohyun.github.io/aitrenddaily-hub/
- 자료 카드 39편 + **상황별 툴 조합(레시피) 3편** + 프리미엄(PRO) 카드 2편 = 44장
- 빈칸 채우기 프롬프트 29종 (2027 AI 지원금·수당 캘린더 · 법령 플러그인 세팅 · 프론티어 AI 참여 준비 · 카카오 하츠 부르는법 · CU 재고조회 · 챗지피티 한도 초기화 · 관세청 세관신고 웹 해킹 · 청년 AI 성장권 · 클로드 스킬 악성 캠페인 · 제미나이 기록 이전 · 클로드 5.6 · 스카이다이브 · AI 기본법 · 네이버 버드 · 클로드 음성 · 나노바나나 3 발표 이미지 · 클링 AI 45초 영상 · 슬라이드 레이아웃 · 챗GPT 프로젝트 · 노션 방학 계획 · 메타 뮤즈 작업 지시 · 제미나이 에이전트 지시문 · 얼굴 유지 · AI 면접 · AI 영어회화 · 노트북LM 학습 · LV1~4 템플릿)

## 구조

```
index.html            화면 마크업
styles.css            디자인 (다크 #0B0F17 · 코발트 #3B82F6 + 민트/골드 · 데스크톱 4열 / 모바일 2열)
app.js                카드 렌더링 · 검색 · 카테고리 필터 · 모달 · 빈칸 채우기 · 클립보드 복사
data.js               카드 44장(레시피 3 포함) + 추천 툴 6개 데이터 (여기만 고치면 사이트가 바뀝니다)
assets/thumbs/        카드 썸네일 41장 (9:16, 720×1280, JPEG) — 레시피 카드는 CSS로 그립니다
.nojekyll             GitHub Pages에서 Jekyll 처리를 건너뛰게 하는 빈 파일
```

빌드 도구 없음. 파일을 그대로 올리면 GitHub Pages에서 동작합니다(상대 경로만 사용).

## 카드 추가하기

`data.js`의 `items` 배열에 카드를 추가합니다.

```js
{
  id: "my-card",                 // URL 해시 (#/my-card) 로도 열립니다
  kind: "reel",                  // "reel" | "blog" | "pro" | "recipe"
  cat: "ai",                     // recipe | ai | prompt | career | productivity | pro
  date: "2026-12-11",
  isNew: true,                   // 카드에 NEW 배지 (최신 6건만 true)
  note: "조회 1,164 · 저장 21",   // 선택
  title: "카드 제목",
  sub: "한 줄 설명",
  thumb: "assets/thumbs/xxx.jpg",
  summary: ["요약 1", "요약 2", "요약 3"],
  copy: { label: "프롬프트", text: "복사될 내용" },
  links: [{ label: "릴스 보기", href: "...", primary: true }]
}
```

새 릴스 썸네일은 9:16(720×1280 내외) JPEG로 `assets/thumbs/`에 넣으면 됩니다.

## 빈칸 채우기 프롬프트 (`builder`)

카드에 `builder`를 달면 모달 맨 위에 입력 폼이 생기고, 입력한 값이 아래 프롬프트 안으로 **실시간으로 들어가 파란색으로 하이라이트**됩니다.
`copy.text` 안의 `{{키}}`가 빈칸 자리이고, 입력하지 않은 칸은 `fallback`(예시값)으로 채워집니다.

```js
copy: {
  label: "발표자료 구성 프롬프트",
  text: "{{topic}} 주제로 {{audience}}에게 발표할 자료를 만들 거야. 발표 시간은 {{minutes}}이야.\n1) 목차 4개..."
},
builder: {
  title: "주제·청중·발표 시간만 넣으면 12장 구성이 나와요",
  fields: [
    { key: "topic", label: "발표 주제", placeholder: "예: 교내 창업지원 제도",
      fallback: "교내 창업지원 제도", examples: ["교내 창업지원 제도", "우리 동네 상권 분석"] }
  ]
}
```

- `copy.text`의 `{{키}}`와 `fields[].key`는 **정확히 같은 이름**이어야 합니다(빠지면 `{{키}}`가 그대로 복사됩니다).
- `examples`는 입력칸 아래 빠른 예시 칩으로 붙습니다. `fallback`은 "비워 두면 들어가는 값"이라 반드시 채워 주세요.
- 복사 버튼은 `copy.text`가 아니라 **빈칸이 채워진 결과**를 클립보드에 넣습니다.

## 상황별 툴 조합 (`kind: "recipe"`)

썸네일 이미지 없이 카드 안에 `Step 1 → 2 → 3` 체인이 그려지고, 모달에서는 단계별 툴·할 일·설명이 순서대로 보입니다.
`DATA.todayRecipe`에 적은 id가 히어로 아래 **`오늘의 추천 조합` 배너**에 걸립니다.

```js
{
  id: "recipe-present",
  kind: "recipe",
  cat: "recipe",
  tag: "발표·PPT",           // 카드 안 상단 태그
  total: "약 30분",          // 카드 하단 소요 시간
  title: "발표 1시간 전 컷",
  sub: "자료는 이미 있어요. 요약 → 12장 구조 → PPT만 남았어요",
  steps: [
    { tool: "노트북LM", act: "자료 요약", detail: "50쪽 PDF를 넣고 3줄 요약만 뽑기", prompt: "..." }
  ],
  summary: ["...", "...", "..."],
  copy: { label: "레시피 전체 복붙 — 툴별 프롬프트 3개", text: "STEP 1. ..." },
  links: [{ label: "Gemini Notebook", href: "https://notebooklm.google.com", primary: true }]
}
```

## 프리미엄(PRO) 카드

`cat: "pro"` 로 넣으면 상단 **프리미엄 PRO** 탭과 카드 그리드에 골드 배지로 표시되고,
모달에서는 전체 프롬프트 대신 **구성품 목차 + 샘플 1개 + 구매 버튼**이 보입니다.

```js
{
  id: "pro-sample",
  kind: "pro",
  cat: "pro",
  date: "2026-12-11",
  isNew: false,
  title: "상품 이름",
  sub: "한 줄 설명",
  thumb: "assets/thumbs/pro-xxx.jpg",
  price: 9900,                       // 카드에 ₩9,900 로 표시
  summary: ["소개 3줄"],
  contents: ["① 구성품 …", "② 구성품 …"],   // 모달 구성품 목차
  copy: { label: "샘플 미리보기 — …", text: "샘플 프롬프트" },
  checkoutUrl: "https://…",          // 결제 링크 — 이 주소만 바꾸면 버튼이 바뀝니다
  checkoutLabel: "결제하고 바로 받기",
  links: [{ label: "인스타 DM으로 문의", href: "https://ig.me/m/aitrenddaily.kr", primary: true }]
}
```

현재 두 PRO 카드의 `checkoutUrl`은 인스타 DM(`https://ig.me/m/aitrenddaily.kr`)입니다.
스토어·결제 페이지가 생기면 `checkoutUrl`과 `checkoutLabel`만 교체하면 됩니다.

## 미리 보기

```bash
python3 -m http.server 8777
# 브라우저에서 http://127.0.0.1:8777/
```

`file://`로 열면 클립보드 복사가 브라우저 정책에 막힐 수 있어 로컬 서버를 권장합니다.

## 기능

- 실시간 검색 (제목·요약·프롬프트 본문·구성품·레시피 단계까지 검색, `/` 키로 포커스)
- 카테고리 칩 필터(전체 / **툴 조합** / AI 툴 / 프롬프트 / 대학생·취업 / 생산성 / 프리미엄 PRO) + 결과 편수 카운터
- 히어로 아래 **오늘의 추천 조합** 배너 → 추천 레시피 모달 바로 열기
- 카드 → 모달: 빈칸 채우기 폼(해당 카드) → 요약 3줄 → 복사 박스(복사 완료 토스트) → 공식 사이트·블로그 링크 → 같은 카테고리 다른 자료
- 레시피 카드 모달: STEP 1 → 2 → 3 체인 → 요약 → 레시피 전체 복붙
- PRO 카드 모달: 구성품 목차 → 샘플 미리보기(복사 가능) → 구매 버튼
- `#/카드id` 딥링크 (예: `#/face`, `#/recipe-present`) — 릴스 설명란에 바로 걸 수 있음
- 키보드: `Esc` 닫기, `Tab` 모달 내 순환, 모달 열림 시 배경 스크롤 잠금, 모달을 열 때마다 본문 스크롤 맨 위로

## 배포

GitHub Pages는 **`gh-pages` 브랜치**를 배포 소스로 쓰고 있습니다(저장소 Settings → Pages).
그래서 수정 후에는 `main`과 `gh-pages`를 **같은 커밋으로** 올려야 사이트에 반영됩니다.

```bash
git push origin main
git push origin main:gh-pages
```

`index.html`의 `?v=20261211d`는 방문자 캐시를 피하려는 값입니다. CSS·JS를 고치면 숫자를 올려 주세요.
(HTML 자체는 GitHub Pages가 몇 분간 캐시하므로, 배포 직후 확인할 때는 `?v=...` 같은 쿼리를 붙여 열면 확실합니다.)

## 검수 기록

- 2026-12-11 v2(빌더·툴 조합·코발트/민트) 배포: `main` = `gh-pages` 동기화, Pages 빌드 `built` 확인
- 라이브 URL에서 카드 24장(레시피 3 포함) · 칩 7개 한 줄 · 카운터 `자료 19편 · 툴 조합 3 · 프리미엄 2` 확인
- 빈칸 채우기: `주제: 수강신청 꿀팁 발표` 입력 → 프롬프트 해당 줄 실시간 교체(파란 하이라이트), 예시값은 점선 표시, 복사 토스트 `복사했어요 · 회색 예시값은 바꿔 쓰세요` 확인
- 레시피: `툴 조합` 탭 3장 · 배너 클릭 → 모달 STEP 1→2→3 체인 · 레시피 전체 복붙 확인
- 모바일 390px: 메인·빌더 모달·레시피 모달 모두 `scrollWidth == clientWidth` (가로 오버플로 0건)
- 개인정보(실명·연락처·주소·학교·계정) 텍스트 0건 — 브랜드 표기는 `ATD` / `aitrenddaily`만 사용
