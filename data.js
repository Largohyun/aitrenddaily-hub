/* ATD hub — card data.
   모든 항목은 @aitrenddaily.kr 릴스 / blog.naver.com/aitrenddaily에 실제로 올린 주제에서 뽑았습니다.
   프롬프트·체크리스트는 릴스 댓글 키워드로 보낸 실행 자료를 그대로 다시 쓴 것입니다. */

const IG = "https://www.instagram.com/aitrenddaily.kr/";
const BLOG = "https://blog.naver.com/aitrenddaily";

window.ATD_DATA = {
  categories: [
    { id: "all", label: "전체" },
    { id: "ai", label: "AI 툴" },
    { id: "prompt", label: "프롬프트" },
    { id: "career", label: "대학생·취업" },
    { id: "productivity", label: "생산성" },
    { id: "pro", label: "프리미엄 PRO" }
  ],

  catLabel: { ai: "AI 툴", prompt: "프롬프트", career: "대학생·취업", productivity: "생산성", pro: "프리미엄 PRO" },

  tools: [
    { name: "Gemini Notebook", badge: "노트", desc: "강의자료 PDF 넣고 시험 범위만 뽑기", href: "https://notebooklm.google.com" },
    { name: "ChatGPT", badge: "챗", desc: "이미지·음성·파일까지, 프롬프트 실험용", href: "https://chatgpt.com" },
    { name: "Claude", badge: "챗", desc: "긴 문서 정리와 문장 다듬기", href: "https://claude.ai" },
    { name: "Google Flow", badge: "영상", desc: "매일 크레딧으로 8초 컷 영상", href: "https://flow.google.com" },
    { name: "Suno", badge: "음악", desc: "가사만 쓰면 30초 BGM부터 보컬곡까지", href: "https://suno.com" },
    { name: "Gamma", badge: "발표", desc: "목차만 넣으면 발표자료 10장", href: "https://gamma.app" }
  ],

  items: [
    {
      id: "face",
      kind: "reel",
      cat: "prompt",
      date: "2026-11-26",
      isNew: false,
      note: "조회 1,164 · 저장 21",
      title: "챗GPT 얼굴 유지 프롬프트",
      sub: "사진 속 얼굴 그대로, 옷과 배경만 바꾸기",
      thumb: "assets/thumbs/reel-face.jpg",
      summary: [
        "얼굴이 바뀌는 건 '사진을 다시 그려 달라'고 시켰기 때문이에요. 참조 사진을 먼저 고정해야 합니다.",
        "인물 사진 1장을 첨부하고, 프롬프트 맨 앞에 얼굴·헤어·피부톤 유지를 못 박으세요.",
        "결과가 아쉬우면 프롬프트를 바꾸지 말고 같은 조건으로 2~3번 다시 뽑는 편이 빠릅니다."
      ],
      copy: {
        label: "이미지 프롬프트 (ChatGPT · Gemini)",
        text: "Use the attached photo as the identity reference.\nKeep the exact same face, facial structure, hairstyle, skin tone and expression.\nDo not beautify, slim, age or redraw the face.\n\nChange only two things:\n- outfit: black turtleneck\n- background: plain dark studio, no props\n\nLighting: soft key light from the left, subtle rim light on the shoulders.\nPhotorealistic, 85mm lens, natural skin texture, no text, no watermark.\nIf the face differs from the reference at all, redraw until it matches exactly."
      },
      links: [
        { label: "릴스 보기", href: IG, primary: true },
        { label: "ChatGPT", href: "https://chatgpt.com" }
      ]
    },
    {
      id: "video",
      kind: "reel",
      cat: "ai",
      date: "2026-11-27",
      isNew: false,
      title: "무료로 1분 만에 AI 영상 뽑기",
      sub: "결제 0원 · 세로 9:16 시네마틱 컷",
      thumb: "assets/thumbs/reel-video.jpg",
      summary: [
        "무료 한도는 대부분 한국 시간 0시에 다시 채워집니다. 실패하거나 취소한 생성은 횟수에 안 들어가요.",
        "프롬프트는 장면 → 카메라 → 조명 → 무드 → 길이·비율 순서로 쓰면 결과가 덜 흔들립니다.",
        "30초 숏폼은 8초 컷 4개로 쪼개면 하루 무료 한도 안에서 끝납니다."
      ],
      copy: {
        label: "영상 프롬프트 (9:16 숏폼 훅)",
        text: "비 내리는 밤의 네온 거리, 젖은 아스팔트에 시안과 마젠타 조명이 번짐, 낮은 앵글에서 천천히 앞으로 이동하는 카메라, 얕은 심도, 필름 그레인, 시네마틱 컬러 그레이딩, 차량 불빛 반사, 8초, 9:16, 화면에 글자 없음"
      },
      links: [
        { label: "릴스 보기", href: IG, primary: true },
        { label: "Google Flow", href: "https://flow.google.com" }
      ]
    },
    {
      id: "nblm",
      kind: "reel",
      cat: "ai",
      date: "2026-11-30",
      isNew: false,
      title: "PDF 100쪽, 밤새지 않고 읽기",
      sub: "Gemini Notebook(노트북LM) 기말 세팅",
      thumb: "assets/thumbs/reel-nblm.jpg",
      summary: [
        "과목 하나당 노트북 하나. 소스는 이번 시험 범위만 체크하세요 — 안 쓰는 자료가 많으면 답이 흩어집니다.",
        "뽑는 순서는 학습 가이드 → 플래시카드 → 퀴즈 → 오디오 요약. 무거운 결과물은 맨 마지막에.",
        "제출 전에는 답에 붙은 출처 번호를 눌러 원문 페이지와 대조하세요."
      ],
      copy: {
        label: "학습 가이드 프롬프트",
        text: "이 노트북의 자료는 [과목명] 기말고사 범위야.\n시험에 나올 개념만 골라서 \"정의 → 왜 중요한지 → 예시\" 순서로 정리해 줘.\n교수님이 강조했거나 반복해서 나온 부분은 문장 앞에 [중요] 표시를 붙여 줘.\n한 개념당 3문장을 넘기지 말고, 표로 묶을 수 있는 건 표로 보여 줘."
      },
      links: [
        { label: "릴스 보기", href: IG, primary: true },
        { label: "Gemini Notebook", href: "https://notebooklm.google.com" }
      ]
    },
    {
      id: "level",
      kind: "reel",
      cat: "prompt",
      date: "2026-12-01",
      isNew: false,
      title: "AI 활용 레벨 LV1~4",
      sub: "같은 챗봇도 프롬프트 3칸이면 달라져요",
      thumb: "assets/thumbs/reel-level.jpg",
      summary: [
        "LV1 질문·요약, LV2 내 자료 넣기, LV3 리서치·문서 초안, LV4 반복 자동화. 지금 내 속도보다 한 칸 위만 하면 됩니다.",
        "대화 하나에는 작업 하나. 요약·번역·표를 한 대화에 섞으면 앞 내용에 끌려갑니다.",
        "결과가 별로면 새로 쓰지 말고 '어디가 별로인지'를 말해 다시 시키는 게 빠릅니다."
      ],
      copy: {
        label: "역할 · 조건 · 형식 3칸 템플릿",
        text: "[역할] 너는 [전공/직무] 3년차 실무자야. 나는 같은 분야 1학년이라고 생각하고 설명해 줘.\n[조건] 답은 3줄 이내, 전문용어는 한 번 풀어서, 돈·시간이 드는 방법은 빼 줘.\n[형식] 표(항목 / 방법 / 걸리는 시간)로만. 서론·인사말 없이 표부터.\n[내 상황] [지금 하려는 일 한 줄]"
      },
      links: [
        { label: "릴스 보기", href: IG, primary: true },
        { label: "Claude", href: "https://claude.ai" }
      ]
    },
    {
      id: "clova",
      kind: "reel",
      cat: "productivity",
      date: "2026-12-02",
      isNew: false,
      title: "강의 녹음 300분, 요약 15회로 버티기",
      sub: "클로바노트 무료 한도 계산법",
      thumb: "assets/thumbs/reel-clova.jpg",
      summary: [
        "무료는 월 변환 300분 · AI 요약 15회 · 1회 180분. 75분 수업 4회면 한 과목 기말도 다 담기지 않습니다.",
        "요약은 회차마다 15번이 아니라 단원 3개로 묶어 3번만. 나머지는 예상 문제·백업용으로 남겨 두세요.",
        "지우기 전 3줄 백업 — 지운 회차는 다시 들을 수 없습니다."
      ],
      copy: {
        label: "강의 정리 프롬프트",
        text: "아래 전사문을 시험 대비용으로 정리해줘.\n\n[형식]\n1) 핵심 주장 3개 (각 1줄)\n2) 시험에 나올 포인트 5개 (교수님이 강조한 표현 그대로 인용)\n3) 헷갈리는 용어 3쌍 (A vs B 차이 1줄씩)\n4) 00:00 형태의 타임스탬프 붙이기\n\n[조건]\n- 전사문에 없는 내용은 추가하지 말 것\n- 숫자·고유명사는 원문 표기 그대로\n\n[전사문 붙여넣기]"
      },
      links: [
        { label: "릴스 보기", href: IG, primary: true },
        { label: "클로바노트", href: "https://clovanote.naver.com" }
      ]
    },
    {
      id: "plag",
      kind: "reel",
      cat: "prompt",
      date: "2026-12-04",
      isNew: false,
      title: "표절률 숫자 두 개, 뭐가 다른가",
      sub: "유사도 검사와 AI 판별은 다른 시험이에요",
      thumb: "assets/thumbs/reel-plag.jpg",
      summary: [
        "유사도(카피킬러)와 AI 판별(GPT킬러·턴잇)은 재는 대상이 다릅니다. 하나가 낮다고 안전한 게 아니에요.",
        "목차·참고문헌·인용 제외 옵션을 켜고 한 번 더 돌리세요. 정의 문장·법조문·흔한 표현도 잡힙니다.",
        "숫자가 높게 나오면 수정 이력 · 프롬프트 기록 · 초안 날짜를 소명 자료로 모아 두세요."
      ],
      copy: {
        label: "AI 활용 표기 예시 (본문 맨 앞·뒤)",
        text: "이 과제의 자료 조사와 개요 정리 단계에서 ChatGPT(2026년 12월 접속)를 사용했습니다. 생성된 문장은 초안으로만 쓰고 본문은 직접 다시 썼으며, 인용한 자료는 원문을 확인했습니다.\n\n(짧게 쓸 때)\n자료 조사와 목차 구성에 Gemini를 사용했고, 본문 작성과 결론 도출은 직접 했습니다. 인용 자료는 원문을 대조했습니다."
      },
      links: [
        { label: "릴스 보기", href: IG, primary: true },
        { label: "카피킬러", href: "https://www.copykiller.com" }
      ]
    },
    {
      id: "music",
      kind: "reel",
      cat: "ai",
      date: "2026-12-05",
      isNew: false,
      title: "무료로 AI 노래 만들기",
      sub: "가사만 쓰면 30초 BGM부터 보컬곡까지",
      thumb: "assets/thumbs/reel-music.jpg",
      summary: [
        "무료는 '만들기'까지, 유료는 '가져가기'부터. 돈이 오가는 영상이면 처음부터 유료 플랜에서 만드세요.",
        "가사는 직접 쓰세요. 나중에 내가 썼다는 걸 설명할 수 있는 유일한 부분입니다.",
        "태그는 장르 → BPM → 무드 → 악기 → 보컬 → 길이 순서로. 앞에 올수록 강하게 반영됩니다."
      ],
      copy: {
        label: "BGM 프롬프트 (보컬 없음)",
        text: "Instrumental only, no vocals.\nMood: warm and hopeful, late-night study room.\nGenre: lo-fi hip hop, 84 BPM.\nInstruments: soft electric piano, muted drum break, vinyl noise, upright bass.\nStructure: 4-bar intro that loops cleanly, no big drop, no ending fade.\nLength: 30 seconds. Keep the mix quiet and unobtrusive under voice-over."
      },
      links: [
        { label: "릴스 보기", href: IG, primary: true },
        { label: "Suno", href: "https://suno.com" }
      ]
    },
    {
      id: "aifree",
      kind: "reel",
      cat: "career",
      date: "2026-12-06",
      isNew: false,
      title: "학생이면 1년 무료, 12.31 마감",
      sub: "구글 AI 플러스 학생 인증 순서",
      thumb: "assets/thumbs/reel-aifree.jpg",
      summary: [
        "개인 구글 계정으로 시작하세요. 학교에서 받은 계정은 대상이 아니고 졸업하면 접근이 끊깁니다.",
        "SheerID 학생 인증 → 결제수단 등록까지 해야 신청이 끝납니다. 무료라도 카드가 필요해요.",
        "1년 뒤 자동결제 금액은 안내마다 달라요. 가입 화면에 뜬 금액을 캡처해 두세요."
      ],
      copy: {
        label: "신청 순서 (메모장에 붙여넣기)",
        text: "[ ] 개인 구글 계정으로 로그인\n[ ] SheerID 학생 인증 (이름·학교가 증빙과 같아야 함)\n[ ] 결제수단 등록\n[ ] 청구 예정 금액 화면 캡처\n[ ] 1년 뒤 같은 날짜에 해지 알림 2개 (D-7, D-1)\n[ ] 매년 재인증 일정 확인"
      },
      links: [
        { label: "릴스 보기", href: IG, primary: true },
        { label: "학생 혜택 페이지", href: "https://gemini.google.com/students" }
      ]
    },
    {
      id: "interview",
      kind: "reel",
      cat: "career",
      date: "2026-12-07",
      isNew: true,
      title: "1분 답변을 90초로 늘리기",
      sub: "결론 10초 · 근거 50초 · 결과 30초",
      thumb: "assets/thumbs/reel-interview.jpg",
      summary: [
        "90초를 세 블록으로 나누면 꼬리질문이 붙어도 답이 흔들리지 않습니다.",
        "숫자 → 내가 한 일 → 달라진 결과. 이 셋이 한 문장 안에 있어야 합니다.",
        "자소서 문장마다 '왜 · 어떻게 · 결과' 3줄을 붙여 두면 면접 질문의 재료가 미리 준비됩니다."
      ],
      copy: {
        label: "90초 답변 템플릿",
        text: "[결론 10초]\n저는 (상황)에서 (내가 한 일)을 했고, 그 결과 (숫자로 바뀐 것)입니다.\n\n[근거 50초]\n당시 문제는 (구체적 장면 · 수치)였습니다.\n그래서 (순서 1) → (순서 2) → (순서 3) 순서로 진행했습니다.\n가장 어려웠던 건 (걸림돌)이었고, (판단 기준)으로 넘겼습니다.\n\n[결과·배움 30초]\n결과적으로 (전 · 후 숫자)가 됐습니다.\n이 경험에서 얻은 건 (재사용 가능한 원칙)입니다.\n그래서 (지원 직무)에서도 같은 방식으로 (적용할 일)을 하겠습니다."
      },
      links: [
        { label: "릴스 보기", href: IG, primary: true }
      ]
    },
    {
      id: "license",
      kind: "reel",
      cat: "career",
      date: "2026-12-08",
      isNew: true,
      title: "AI 자격증, 응시료 환급까지",
      sub: "8만 원은 환급, 3만 8천 원은 대개 제외",
      thumb: "assets/thumbs/reel-license.jpg",
      summary: [
        "청년 응시료 지원은 국가공인 자격이 기준이에요. AICE Associate(8만 원)는 대상이고, AI-POT(3.8만 원)은 아닌 경우가 많습니다.",
        "접수증이 아니라 응시확인서(성적표)가 필요합니다. 자격증 발급비는 응시료와 별도예요.",
        "지자체 예산이 떨어지면 공고 기간보다 먼저 닫힙니다. 여유 있게 신청하세요."
      ],
      copy: {
        label: "환급 서류 4종 체크리스트",
        text: "[ ] 신분증 사본\n[ ] 결제 영수증 (응시료를 낸 사실)\n[ ] 응시확인서 또는 성적표 (접수증은 반려되는 경우가 많음)\n[ ] 본인 명의 통장 사본\n\n확인: pqi.or.kr → 자격정보 → 민간자격 검색 → 자격구분 '공인' 체크"
      },
      links: [
        { label: "릴스 보기", href: IG, primary: true },
        { label: "AICE", href: "https://aice.study" }
      ]
    },
    {
      id: "moduai",
      kind: "reel",
      cat: "ai",
      date: "2026-12-09",
      isNew: true,
      title: "모두의 AI, 신청은 없습니다",
      sub: "에이닷올 · 톡톡박사 · 이음큐브 비교",
      thumb: "assets/thumbs/reel-moduai.jpg",
      summary: [
        "사전 신청 절차가 없어요. '무료 이용권 사전 신청' 문자가 오면 사칭입니다.",
        "세 서비스는 서로 다른 회사라 같이 써도 됩니다. 다만 첫 주에 셋을 다 켜면 판단이 안 되니 하나만.",
        "인증번호·비밀번호를 물어보는 안내는 어느 기관도 보내지 않습니다."
      ],
      copy: {
        label: "바로 써 보는 질문 3개",
        text: "① 행정\n재학증명서를 떼야 해. 발급에 필요한 본인인증 절차와, 수수료가 발생하는지 먼저 알려줘. 발급 전에 내가 확인해야 할 항목을 세 개만 짚어줘.\n\n② 생활\n나는 대학생이고 방학에 쓸 수 있는 지원 제도를 찾고 있어. 신청 기간·자격·필요 서류를 표로 정리하고, 마지막에 원문 공고를 확인할 수 있는 기관 이름을 적어줘.\n\n③ 여행·예매\n이번 주 금요일 오전, 서울에서 대구 가는 기차 두 자리를 찾아줘. 시간대 후보를 세 개만 주고, 각 후보의 소요 시간과 요금을 같이 알려줘. 결제는 내가 직접 할 거야."
      },
      links: [
        { label: "릴스 보기", href: IG, primary: true }
      ]
    },
    {
      id: "engconv",
      kind: "reel",
      cat: "productivity",
      date: "2026-12-10",
      isNew: true,
      title: "AI 영어회화, 7일 뒤 결제됩니다",
      sub: "무료 체험 함정 · 해지 경로 4종",
      thumb: "assets/thumbs/reel-engconv.jpg",
      summary: [
        "같은 상품도 앱 결제 119,000원 / 웹 결제 99,000원. 첫 구매 7일 체험은 앱 결제에만 있습니다.",
        "해지는 체험 종료 하루 전. 결제한 곳(앱스토어·구글플레이·웹)에서만 됩니다.",
        "구독 목록에 안 보이면 다른 계정으로 결제된 경우가 많아요. 영수증 메일의 계정부터 확인하세요."
      ],
      copy: {
        label: "음성 모드 역할극 프롬프트",
        text: "You are a barista at a busy cafe in Seattle. I will order. Ask me one question at a time, like size, milk, here or to go. Reply in English only, one or two sentences. Do not correct me during the conversation.\n\n(끝난 뒤)\nList only the expressions I got wrong, with the natural version next to each one."
      },
      links: [
        { label: "릴스 보기", href: IG, primary: true }
      ]
    },

    {
      id: "layout",
      kind: "reel",
      cat: "prompt",
      date: "2026-12-11",
      isNew: true,
      title: "AI에 시킬 슬라이드 레이아웃 6가지",
      sub: "이름 6개만 바꿔 말해도 결과가 달라져요",
      thumb: "assets/thumbs/reel-layout.jpg",
      summary: [
        "AI가 매번 같은 네모만 그리는 건 레이아웃 '이름'을 말해 주지 않았기 때문입니다. 이름만 바꿔도 결과가 달라져요.",
        "벤토·스플릿·빅넘버·타임라인·지그재그·풀블리드. 프롬프트에 그대로 넣거나 '3번 레이아웃으로 다시 짜줘'처럼 다시 시켜도 됩니다.",
        "발표 12장이면 4장마다 레이아웃을 한 번씩 바꿔 보세요. 같은 레이아웃이 반복되면 다시 네모처럼 보입니다."
      ],
      copy: {
        label: "레이아웃 6종 + 복붙 프롬프트",
        text: "[레이아웃 이름 6가지 — 프롬프트에 그대로 넣기]\n1. 벤토 그리드 (bento grid) — 칸 크기를 다르게, 모자이크처럼\n2. 스플릿 스크린 (split screen) — 화면을 좌우로 갈라 대비\n3. 빅 넘버 (big number) — 숫자 하나만 화면만 하게\n4. 타임라인 (timeline) — 가로로 순서대로 줄 세우기\n5. 지그재그 (zig-zag) — 사진과 글을 번갈아 엇갈리게\n6. 풀블리드 (full bleed) — 사진을 꽉 채우고 글자를 얹기\n\n[복붙용 프롬프트 — 발표자료 12장]\n주제: [발표 주제]\n12장짜리 발표자료를 만들어 줘. 레이아웃은 아래 6개를 섞어서 써.\n- 표지: 풀블리드\n- 문제 제기: 빅 넘버 (핵심 숫자 하나만 크게)\n- 현황: 벤토 그리드 (칸 4개, 크기 다르게)\n- 과정: 타임라인 (3단계)\n- 사례: 지그재그 (사진과 설명 교대)\n- 비교: 스플릿 스크린 (좌: 기존 / 우: 개선)\n한 장에 글자는 3줄 이내, 숫자는 내가 채울 자리만 [ ]로 비워 둬.\n각 장 아래에 어떤 레이아웃을 썼는지 한 줄로 적어 줘.\n\n[결과가 아쉬울 때]\n\"지금 3번(빅 넘버) 레이아웃으로 다시 짜줘. 다른 장은 그대로 둬.\"\n\"5번 장을 지그재그로 바꿔 줘. 사진 자리는 [ ]로 비워 둬.\""
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/p/DgzTmtcy_Lj/", primary: true }
      ]
    },
    {
      id: "gptproject",
      kind: "reel",
      cat: "ai",
      date: "2026-12-11",
      isNew: true,
      title: "챗GPT 프로젝트 — 내 GPT, 오늘 문 닫습니다",
      sub: "지침 3줄 · 파일 5개로 옮기는 순서",
      thumb: "assets/thumbs/reel-gptproject.jpg",
      summary: [
        "맞춤 GPT 페이지가 12.11로 닫힙니다. 지침과 지식 파일은 넘어가지만 맞춤 작업·선택 모델·공유 설정은 따라오지 않아요.",
        "대안은 프로젝트입니다. 무료 계정도 개수 제한 없이 만들 수 있고, 파일은 5개까지 들어갑니다.",
        "과목 하나에 강의자료 2 · 과제 안내 1 · 기출 1 · 오답 메모 1, 그리고 지침 3줄. 무엇을 5개에 넣는지가 결과를 바꿉니다."
      ],
      copy: {
        label: "지침 3줄 템플릿 + 이전 체크리스트",
        text: "[프로젝트 지침 3줄 — 그대로 붙여넣기]\n답은 한국어로, 결론을 첫 줄에 써.\n근거는 내가 올린 파일에서만 찾고, 파일 이름과 페이지를 함께 적어.\n파일에 없는 내용이면 추측하지 말고 \"자료에 없음\"이라고 답해.\n\n[파일 5개 배분 — 과목 하나 기준]\n1. 강의자료 (시험 범위만 잘라서)\n2. 과제·평가 안내\n3. 기출·퀴즈\n4. 내 오답 메모\n5. 내가 쓴 초안 또는 교수 피드백\n\n[이전 체크리스트 6단계]\n[ ] 내 GPT 목록에서 옮길 것·버릴 것 나누기\n[ ] 이전 전에 원본 수정 (이전하면 읽기 전용이 되고 삭제도 안 됨)\n[ ] 게시 상태 확인 — 최신 '게시' 버전만 넘어감\n[ ] 마이그레이션 실행 (지침 → 스킬, 지식 파일 → 참조 파일)\n[ ] 안 넘어간 것 다시 만들기 — 맞춤 작업·선택 모델·공유 설정·시작 문구\n[ ] 아래 질문 4개로 이전 전후 비교\n\n[확인용 질문 4개]\n1) \"내가 올린 파일에서 시험 범위만 표로 뽑아 줘. 페이지 번호도 같이.\"\n2) \"이번 과제 채점 기준을 3줄로 요약하고, 내 초안에서 빠진 항목만 짚어 줘.\"\n3) \"지난번처럼, 같은 질문에 같은 형식으로 다시 답해 줘.\"\n4) (핵심) \"자료에 없는 내용은 '자료에 없음'이라고만 답하고, 확인 질문은 하지 마.\""
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/p/DgzZhcOsUbM/", primary: true },
        { label: "ChatGPT", href: "https://chatgpt.com" }
      ]
    },

    /* ------------------------------------------------------------- blog */
    {
      id: "blog-ppt",
      kind: "blog",
      cat: "productivity",
      date: "2026-12-01",
      isNew: false,
      title: "노트북LM으로 PPT 만들기",
      sub: "자료 넣고 슬라이드까지, 몇 분이면",
      thumb: "assets/thumbs/blog-ppt.jpg",
      summary: [
        "노트북LM은 노트에 올린 자료만 근거로 답합니다. 발표 자료의 '근거 있는 초안'용으로 맞아요.",
        "목차 4개 → 장별 제목과 한 줄 메시지 → 슬라이드 순서로 좁혀 가면 다시 만드는 일이 줄어듭니다.",
        "출처 번호가 붙은 문장만 남기고, 숫자는 내가 채우세요."
      ],
      copy: {
        label: "발표자료 구성 프롬프트",
        text: "[주제]로 발표 12장을 만들 거야.\n1) 먼저 목차 4개(문제 → 현황 → 해결 → 기대효과)로 잡아 줘.\n2) 각 목차마다 슬라이드 제목 3개씩, 제목 아래 한 줄 메시지(20자 이내)를 붙여 줘.\n3) 표지 1장 + 목차 1장 + 마무리 1장 포함해서 총 12장으로 맞춰 줘.\n4) 슬라이드에 넣을 숫자는 내가 채울 자리만 [ ]로 비워 둬."
      },
      links: [
        { label: "블로그에서 보기", href: BLOG + "/224499744649", primary: true },
        { label: "Gemini Notebook", href: "https://notebooklm.google.com" }
      ]
    },
    {
      id: "blog-benefit",
      kind: "blog",
      cat: "career",
      date: "2026-12-01",
      isNew: false,
      title: "대학생 지원금·해외연수 TOP 5",
      sub: "12월에 열린 것만 마감 순으로",
      thumb: "assets/thumbs/blog-benefit.jpg",
      summary: [
        "12월은 마감이 몰리는 달이에요. 신청 기간이 짧은 것부터 처리하세요.",
        "해외연수·교류전은 팀 필수나 재학 증명이 붙어 준비 기간이 깁니다. 지금 시작해야 하는 이유입니다.",
        "공고는 학교 포털과 운영 기관 원문에서 한 번 더 확인하세요. 마감일이 바뀌는 경우가 있습니다."
      ],
      copy: {
        label: "신청 전 30초 체크",
        text: "[ ] 마감일과 접수 시간(몇 시까지인지)\n[ ] 자격: 학년 · 전공 · 재학 상태 · 지역\n[ ] 팀 필수 여부와 최소 인원\n[ ] 제출물: 신청서 · 계획서 · 증빙 · 포트폴리오\n[ ] 결과 발표일과 활동 기간이 내 일정과 겹치지 않는지"
      },
      links: [
        { label: "블로그에서 보기", href: BLOG + "/224500023713", primary: true }
      ]
    },
    {
      id: "blog-claude",
      kind: "blog",
      cat: "prompt",
      date: "2026-12-02",
      isNew: false,
      title: "클로드 스킬 쓰는 법",
      sub: "매번 설명하던 작업을 한 줄로",
      thumb: "assets/thumbs/blog-claude.jpg",
      summary: [
        "스킬은 '이렇게 처리해 줘'를 문서로 저장해 두는 기능이에요. 매번 같은 설명을 반복하지 않게 해 줍니다.",
        "잘 되는 프롬프트를 그대로 스킬로 옮기는 게 가장 빠른 시작입니다.",
        "반복이 가장 잦은 작업 하나만 먼저 스킬로 만들어 보세요. 여러 개를 한 번에 만들면 관리가 안 됩니다."
      ],
      copy: {
        label: "스킬로 만들 프롬프트",
        text: "앞으로 이 대화에서는 내 기본값을 지켜 줘.\n- 말투: 존댓말, 결론 먼저, 3줄 이내\n- 형식: 항목 / 근거 / 주의 3칸\n- 금지: 추측으로 숫자 만들기, 내가 안 준 정보 지어내기\n- 내 양식: 보고는 \"요약 1줄 → 표 → 다음 할 일\" 순서\n이 규칙을 기억해 두고, 이후 답변은 전부 이 형식으로 해 줘."
      },
      links: [
        { label: "블로그에서 보기", href: BLOG + "/224501527154", primary: true },
        { label: "Claude", href: "https://claude.ai" }
      ]
    },
    {
      id: "blog-pension",
      kind: "blog",
      cat: "career",
      date: "2026-12-02",
      isNew: false,
      title: "미청구 퇴직연금 찾기",
      sub: "알바·인턴 끝나고 안 받은 돈",
      thumb: "assets/thumbs/blog-pension.jpg",
      summary: [
        "퇴직연금은 찾아가지 않으면 그대로 남아 있고, 청구권은 3년이 지나면 소멸합니다.",
        "어카운트인포에서 한 번에 조회됩니다. 조회 자체는 무료예요.",
        "재직 증명이 어려우면 근로계약서·급여명세서를 먼저 모아 두세요."
      ],
      copy: {
        label: "조회 순서 (메모장에 붙여넣기)",
        text: "[ ] 어카운트인포 접속 → 본인인증\n[ ] '퇴직연금' 메뉴에서 가입 이력 조회\n[ ] 사업장명·가입 기간 확인\n[ ] 운용사(은행·증권) 앱에서 잔액 확인\n[ ] 청구 서류: 신분증 · 통장 사본 · 가입 확인서"
      },
      links: [
        { label: "블로그에서 보기", href: BLOG + "/224501653786", primary: true },
        { label: "어카운트인포", href: "https://www.accountinfo.or.kr" }
      ]
    },

    /* ------------------------------------------------------------- pro
       프리미엄 카드는 유료 자료입니다. 결제 링크는 checkoutUrl만 바꾸면 됩니다.
       (지금은 인스타 DM 1:1 링크로 연결 · 스토어 결제 링크가 생기면 그 주소로 교체) */
    {
      id: "pro-prompt-pack",
      kind: "pro",
      cat: "pro",
      date: "2026-12-11",
      isNew: false,
      title: "대학생·크리에이터 올인원 AI 프롬프트 팩 (50+종)",
      sub: "과제·발표·자소서·릴스 대본 복붙 세트",
      thumb: "assets/thumbs/pro-prompt-pack.jpg",
      price: 9900,
      summary: [
        "릴스·블로그에서 소개한 프롬프트를 상황별로 다시 묶고, 빈칸만 채우면 되는 형태로 정리했습니다.",
        "과제·발표·자소서·릴스 대본·이메일 5묶음 50종. 각 프롬프트에 '결과가 아쉬울 때 다시 시키는 문장'을 같이 넣었습니다.",
        "PDF 한 파일로 받습니다. 받은 뒤에는 계속 쓰실 수 있고, 특성상 받은 뒤 환불은 어렵습니다 — 구매 전에 아래 샘플을 먼저 확인해 주세요."
      ],
      contents: [
        "① 과제·레포트 12종 — 자료 요약, 개요 짜기, 인용 정리, AI 활용 표기",
        "② 발표·PPT 12종 — 12장 구성, 레이아웃 6종, 발표 대본, 예상 질문",
        "③ 자소서·면접 10종 — 경험 3줄 구조, 90초 답변, 지원동기·마무리",
        "④ 릴스 대본 8종 — 첫 2초 훅, 컷 구성, 캡션·해시태그",
        "⑤ 이메일·메시지 8종 — 교수님 메일, 팀플 독촉, 거절·정중한 요청",
        "보너스 — 결과가 아쉬울 때 다시 시키는 문장 40개, 상황별 빈칸 표"
      ],
      copy: {
        label: "샘플 미리보기 — 발표 대본 프롬프트",
        text: "[발표 대본 — 12장 / 5분]\n아래 슬라이드 구성으로 발표 대본을 써 줘.\n- 1장당 20초 분량, 말하듯이, 한 문장은 25자 이내\n- 슬라이드에 없는 숫자는 만들지 말고 [확인 필요]로 표시\n- 각 장의 첫 문장은 '이 장에서 말할 것' 한 줄로 시작\n- 마지막 장은 오늘 정할 것 한 가지로 끝내기\n\n[슬라이드 구성]\n1. 표지 / 2. 문제 / 3. 현황 / 4. 해결 / 5. 기대효과\n\n[결과가 아쉬울 때]\n\"3장이 너무 길어. 20초로 줄이고 구어체로 다시.\""
      },
      checkoutUrl: "https://ig.me/m/aitrenddaily.kr",
      checkoutLabel: "결제하고 바로 받기 (준비 중 · DM 문의)",
      links: [
        { label: "인스타 DM으로 문의", href: "https://ig.me/m/aitrenddaily.kr", primary: true }
      ]
    },
    {
      id: "pro-automation",
      kind: "pro",
      cat: "pro",
      date: "2026-12-11",
      isNew: false,
      title: "매일 돌아가는 AI 콘텐츠·일정 자동화 가이드북",
      sub: "노션·GPT·릴스 워크플로우 템플릿 모음",
      thumb: "assets/thumbs/pro-automation.jpg",
      price: 14900,
      summary: [
        "매일 반복하는 일을 '한 번 세팅하면 알아서 도는' 형태로 바꾸는 12개 워크플로우입니다.",
        "아침 브리핑, 릴스 기획→대본, 과제 정리, 일정·마감 추적, 주간 리포트까지 노션 템플릿과 프롬프트를 함께 드립니다.",
        "새로 결제할 도구는 없습니다. 이미 쓰는 노션·챗GPT·캘린더만으로 돌아가게 짰습니다."
      ],
      contents: [
        "① 아침 브리핑 자동화 — 날씨·일정·마감을 한 화면에",
        "② 릴스 기획 → 대본 → 캡션 3단 워크플로우",
        "③ 과제·강의자료 정리 — 폴더 규칙 + 요약 프롬프트",
        "④ 일정·마감 추적 — 캘린더와 노션을 잇는 표",
        "⑤ 주간 리포트 — 한 주 기록을 5줄로",
        "보너스 — 노션 데이터베이스 4종, 주간 체크리스트 12장"
      ],
      copy: {
        label: "샘플 미리보기 — 아침 브리핑 프롬프트",
        text: "[매일 아침 브리핑 — 오늘 일정과 할 일을 붙여 넣고 실행]\n아래는 내 오늘 일정과 할 일이야.\n1) 시간 순서대로 3줄 요약 (몇 시에 무엇)\n2) 오늘 끝나야 하는 것만 굵게 표시\n3) 준비물이 필요한 일정은 앞에 [준비] 붙이기\n4) 비어 있는 1시간 블록이 있으면 '여기서 할 일' 하나 추천\n5) 3줄을 넘기지 말고, 없는 일정은 만들지 마\n\n[오늘 일정]\n...\n[할 일]\n..."
      },
      checkoutUrl: "https://ig.me/m/aitrenddaily.kr",
      checkoutLabel: "결제하고 바로 받기 (준비 중 · DM 문의)",
      links: [
        { label: "인스타 DM으로 문의", href: "https://ig.me/m/aitrenddaily.kr", primary: true }
      ]
    }
  ]
};
