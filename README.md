# ATD hub — aitrenddaily.kr 프로필 링크 자료실

`@aitrenddaily.kr` 인스타 프로필 링크에 걸 **AI·대학생 생산성 자료실** 정적 사이트입니다.
릴스·블로그에 나온 프롬프트와 체크리스트를 카드로 모아 두고, 카드를 누르면 바로 복사할 수 있게 만들었습니다.

- 라이브: https://largohyun.github.io/aitrenddaily-hub/
- 자료 카드 18편 + 프리미엄(PRO) 카드 2편

## 구조

```
index.html            화면 마크업
styles.css            디자인 (다크 #0B0F17 · 데스크톱 4열 / 모바일 2열)
app.js                카드 렌더링 · 검색 · 카테고리 필터 · 모달 · 클립보드 복사
data.js               카드 20개 + 추천 툴 6개 데이터 (여기만 고치면 사이트가 바뀝니다)
assets/thumbs/        카드 썸네일 20장 (9:16, 720×1280, JPEG)
.nojekyll             GitHub Pages에서 Jekyll 처리를 건너뛰게 하는 빈 파일
```

빌드 도구 없음. 파일을 그대로 올리면 GitHub Pages에서 동작합니다(상대 경로만 사용).

## 카드 추가하기

`data.js`의 `items` 배열에 카드를 추가합니다.

```js
{
  id: "my-card",                 // URL 해시 (#/my-card) 로도 열립니다
  kind: "reel",                  // "reel" | "blog" | "pro"
  cat: "ai",                     // ai | prompt | career | productivity | pro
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

- 실시간 검색 (제목·요약·프롬프트 본문·구성품까지 검색, `/` 키로 포커스)
- 카테고리 칩 필터(전체 / AI 툴 / 프롬프트 / 대학생·취업 / 생산성 / 프리미엄 PRO) + 결과 편수 카운터
- 카드 → 모달: 요약 3줄, 복사 박스(복사 완료 토스트), 공식 사이트·블로그 링크, 같은 카테고리 다른 자료
- PRO 카드 모달: 구성품 목차 → 샘플 미리보기(복사 가능) → 구매 버튼
- `#/카드id` 딥링크 (예: `#/face`) — 릴스 설명란에 바로 걸 수 있음
- 키보드: `Esc` 닫기, `Tab` 모달 내 순환, 모달 열림 시 배경 스크롤 잠금

## 배포

GitHub Pages는 **`gh-pages` 브랜치**를 배포 소스로 쓰고 있습니다(저장소 Settings → Pages).
그래서 수정 후에는 `main`과 `gh-pages`를 **같은 커밋으로** 올려야 사이트에 반영됩니다.

```bash
git push origin main
git branch -f gh-pages main && git push origin gh-pages
```

`index.html`의 `?v=20261211a`는 방문자 캐시를 피하려는 값입니다. CSS·JS를 고치면 숫자를 올려 주세요.

## 검수 기록

- 2026-12-11 배포 후 라이브 URL에서 카드 20장 · 프리미엄 탭 · PRO 모달 · 썸네일 20장 로드 확인(HTTP 200)
- 모바일 390px: 카드 2열, 카테고리 칩 2줄 줄바꿈으로 `프리미엄 PRO`까지 보임, PRO 모달 구성품·구매 버튼 확인
- 개인정보(실명·연락처·주소·학교·계정) 텍스트 0건 — 브랜드 표기는 `ATD` / `aitrenddaily`만 사용
