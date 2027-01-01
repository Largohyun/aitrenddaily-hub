/* ATD hub — card data.
   모든 항목은 @aitrenddaily.kr 릴스 / blog.naver.com/aitrenddaily에 실제로 올린 주제에서 뽑았습니다.
   프롬프트·체크리스트는 릴스 댓글 키워드로 보낸 실행 자료를 그대로 다시 쓴 것입니다. */

const IG = "https://www.instagram.com/aitrenddaily.kr/";
const BLOG = "https://blog.naver.com/aitrenddaily";

window.ATD_DATA = {
  categories: [
    { id: "all", label: "전체" },
    { id: "recipe", label: "툴 조합" },
    { id: "ai", label: "AI 툴" },
    { id: "prompt", label: "프롬프트" },
    { id: "career", label: "대학생·취업" },
    { id: "productivity", label: "생산성" },
    { id: "pro", label: "프리미엄 PRO" }
  ],

  catLabel: { recipe: "툴 조합", ai: "AI 툴", prompt: "프롬프트", career: "대학생·취업", productivity: "생산성", pro: "프리미엄 PRO" },

  /* 히어로 아래 '오늘의 추천 조합' 배너에 걸 카드 id */
  todayRecipe: "recipe-present",

  tools: [
    { name: "Gemini Notebook", badge: "노트", desc: "강의자료 PDF 넣고 시험 범위만 뽑기", href: "https://notebooklm.google.com" },
    { name: "ChatGPT", badge: "챗", desc: "이미지·음성·파일까지, 프롬프트 실험용", href: "https://chatgpt.com" },
    { name: "Claude", badge: "챗", desc: "긴 문서 정리와 문장 다듬기", href: "https://claude.ai" },
    { name: "Google Flow", badge: "영상", desc: "매일 크레딧으로 8초 컷 영상", href: "https://flow.google.com" },
    { name: "Suno", badge: "음악", desc: "가사만 쓰면 30초 BGM부터 보컬곡까지", href: "https://suno.com" },
    { name: "Gamma", badge: "발표", desc: "목차만 넣으면 발표자료 10장", href: "https://gamma.app" }
  ],

  items: [
    /* ------------------------------------------------ recipe (상황별 툴 조합) */
    {
      id: "recipe-present",
      kind: "recipe",
      cat: "recipe",
      date: "2026-12-11",
      isNew: false,
      tag: "발표·PPT",
      total: "약 30분",
      title: "발표 1시간 전 컷",
      sub: "자료는 이미 있어요. 요약 → 12장 구조 → PPT만 남았어요",
      steps: [
        {
          tool: "노트북LM",
          act: "자료 요약",
          detail: "50쪽 PDF를 넣고 3줄 요약·예상 질문만 뽑기",
          prompt: "내가 올린 발표 자료 전체에서 발표에 쓸 내용만 골라 줘.\n- 3줄 요약 (한 줄에 하나)\n- 청중이 물어볼 만한 질문 3개\n- 각 요약의 출처 페이지 번호\n자료에 없는 내용은 만들지 마."
        },
        {
          tool: "챗GPT",
          act: "12장 구조",
          detail: "3줄 요약으로 문제 → 현황 → 해결 → 기대효과 4목차",
          prompt: "아래 3줄 요약으로 발표 12장 구조를 짜 줘.\n- 목차 4개: 문제 → 현황 → 해결 → 기대효과\n- 각 장 제목 + 한 줄 메시지(20자 이내)\n- 숫자는 내가 채울 자리만 [ ]로 비워 둬\n[3줄 요약 붙여넣기]"
        },
        {
          tool: "감마",
          act: "PPT 생성",
          detail: "구조를 그대로 넣고 12장 발표자료로",
          prompt: "아래 12장 구조 그대로 발표자료를 만들어 줘.\n- 톤: 다크 네이비 배경 + 흰 제목 + 포인트 컬러 1색\n- 한 장에 글자 3줄 이내, 사진 자리는 [ ]로 비워 둬\n- 표지·마무리 장 포함\n[12장 구조 붙여넣기]"
        }
      ],
      summary: [
        "자료를 다시 읽지 마세요. 노트북LM에 넣고 '발표에 쓸 것만' 뽑는 게 1단계입니다.",
        "2단계는 대화가 아니라 구조 짜기 — 장수와 목차를 먼저 못 박으면 다시 만드는 일이 줄어요.",
        "마지막은 감마에 구조를 그대로 붙여넣기. 디자인은 툴에 맡기고 숫자만 직접 채우세요."
      ],
      copy: {
        label: "레시피 전체 복붙 — 툴별 프롬프트 3개",
        text: "[발표 1시간 전 컷 — 툴 3개 순서대로]\n\nSTEP 1. 노트북LM — 자료 요약\n내가 올린 발표 자료 전체에서 발표에 쓸 내용만 골라 줘.\n- 3줄 요약 (한 줄에 하나)\n- 청중이 물어볼 만한 질문 3개\n- 각 요약의 출처 페이지 번호\n자료에 없는 내용은 만들지 마.\n\nSTEP 2. 챗GPT — 12장 구조\n아래 3줄 요약으로 발표 12장 구조를 짜 줘.\n- 목차 4개: 문제 → 현황 → 해결 → 기대효과\n- 각 장 제목 + 한 줄 메시지(20자 이내)\n- 숫자는 내가 채울 자리만 [ ]로 비워 둬\n[3줄 요약 붙여넣기]\n\nSTEP 3. 감마 — PPT 생성\n아래 12장 구조 그대로 발표자료를 만들어 줘.\n- 톤: 다크 네이비 배경 + 흰 제목 + 포인트 컬러 1색\n- 한 장에 글자 3줄 이내, 사진 자리는 [ ]로 비워 둬\n- 표지·마무리 장 포함\n[12장 구조 붙여넣기]"
      },
      links: [
        { label: "Gemini Notebook", href: "https://notebooklm.google.com", primary: true },
        { label: "ChatGPT", href: "https://chatgpt.com" },
        { label: "Gamma", href: "https://gamma.app" }
      ]
    },
    {
      id: "recipe-apply",
      kind: "recipe",
      cat: "recipe",
      date: "2026-12-11",
      isNew: false,
      tag: "자소서·면접",
      total: "약 40분",
      title: "자소서·면접 원샷",
      sub: "경험 3줄 → 90초 모의면접 → 표절률까지 한 번에",
      steps: [
        {
          tool: "챗GPT",
          act: "경험 3줄",
          detail: "상황 → 내가 한 일 → 숫자로 바뀐 결과로만",
          prompt: "내 자소서에 쓸 경험 하나를 정리할 거야.\n아래 경험을 '상황 → 내가 한 일 → 숫자로 바뀐 결과' 3줄로만 써 줘.\n- 문장마다 25자 이내, 형용사·감정 표현은 빼 줘\n- 숫자가 없으면 [확인 필요]로 표시\n- 내가 쓰지 않은 내용은 만들지 마\n\n[경험 메모]\n..."
        },
        {
          tool: "몬스터 AI",
          act: "90초 모의면접",
          detail: "AI가 질문하고 답변을 분석 — 90초 시간 관리부터",
          prompt: "위 3줄을 그대로 넣고 지원 직무 [ ]로 90초 답변을 연습한다.\n- 첫 10초에 결론, 가운데 50초에 근거 3개, 마지막 30초에 결과\n- 꼬리질문 3개를 받아 보고 답이 흔들린 지점만 메모\n- 녹화된 답변에서는 시선·말 속도만 체크 (내용 평가는 내가)"
        },
        {
          tool: "카피킬러",
          act: "표절률 체크",
          detail: "유사도 검사 — 목차·참고문헌 제외 옵션 켜고 한 번 더",
          prompt: "자소서·레포트를 붙여넣고 유사도 검사를 돌린다.\n- 목차·참고문헌·인용 제외 옵션을 켜고 한 번 더\n- 10% 이상 나온 문장만 원문과 대조해 직접 다시 쓰기\n- AI 판별 점수는 참고만, 초안 날짜·수정 이력은 소명용으로 보관"
        }
      ],
      summary: [
        "면접은 자소서 문장에서 출발합니다. 경험을 3줄로 잘라 두면 예상 질문이 그대로 따라와요.",
        "AI 면접은 내용을 봐 주는 도구가 아니라 시간 관리용이에요. 90초 안에 결론부터 말하는 연습.",
        "마지막은 표절률. 유사도와 AI 판별은 다른 시험이라 둘 다 확인해야 합니다."
      ],
      copy: {
        label: "레시피 전체 복붙 — 3단계 체크 문장",
        text: "[자소서·면접 원샷 — 툴 3개 순서대로]\n\nSTEP 1. 챗GPT — 경험 3줄\n내 자소서에 쓸 경험 하나를 정리할 거야.\n아래 경험을 '상황 → 내가 한 일 → 숫자로 바뀐 결과' 3줄로만 써 줘.\n- 문장마다 25자 이내, 형용사·감정 표현은 빼 줘\n- 숫자가 없으면 [확인 필요]로 표시\n- 내가 쓰지 않은 내용은 만들지 마\n\n[경험 메모]\n...\n\nSTEP 2. 몬스터 AI — 90초 모의면접\n위 3줄을 그대로 넣고 지원 직무 [ ]로 90초 답변을 연습한다.\n- 첫 10초에 결론, 가운데 50초에 근거 3개, 마지막 30초에 결과\n- 꼬리질문 3개를 받아 보고 답이 흔들린 지점만 메모\n- 녹화된 답변에서는 시선·말 속도만 체크 (내용 평가는 내가)\n\nSTEP 3. 카피킬러 — 표절률 체크\n자소서·레포트를 붙여넣고 유사도 검사를 돌린다.\n- 목차·참고문헌·인용 제외 옵션을 켜고 한 번 더\n- 10% 이상 나온 문장만 원문과 대조해 직접 다시 쓰기\n- AI 판별 점수는 참고만, 초안 날짜·수정 이력은 소명용으로 보관"
      },
      links: [
        { label: "ChatGPT", href: "https://chatgpt.com", primary: true },
        { label: "카피킬러", href: "https://www.copykiller.com" }
      ]
    },
    {
      id: "recipe-report",
      kind: "recipe",
      cat: "recipe",
      date: "2026-12-11",
      isNew: false,
      tag: "과제·레포트",
      total: "약 30분",
      title: "과제·레포트 30분 컷",
      sub: "녹음 → 핵심 → 개요. 빈 노트북 앞에서 시작하지 않기",
      steps: [
        {
          tool: "클로바노트",
          act: "강의 녹음",
          detail: "전사문만 뽑고, 요약은 단원 3개로 묶어 3번만",
          prompt: "강의 녹음을 올리고 전사문을 뽑는다.\n- AI 요약은 회차마다 쓰지 말고 단원 3개로 묶어 3번만 (무료 요약 15회 아끼기)\n- 지우기 전에 핵심 3줄은 따로 백업\n- 타임스탬프는 그대로 두기"
        },
        {
          tool: "노트북LM",
          act: "핵심만 뽑기",
          detail: "전사문에서 시험에 나올 것만 표로",
          prompt: "이 전사문에서 시험에 나올 것만 뽑아 줘.\n- 핵심 주장 3개 / 시험 포인트 5개(교수님 표현 그대로) / 헷갈리는 용어 3쌍\n- 전사문에 없는 내용은 추가하지 말 것\n[전사문 붙여넣기]"
        },
        {
          tool: "챗GPT",
          act: "개요·초안",
          detail: "서론 3문장 → 본론 3개 → 결론 2문장",
          prompt: "위 핵심으로 레포트 개요를 짜 줘.\n- 서론(문제 제기 3문장) → 본론 3개(각 근거 2개) → 결론(내 의견 2문장)\n- 각 항목에 쓸 자료 유형만 적고, 문장은 내가 쓸 자리로 비워 둬\n- 인용은 [출처] 표시만 남기기"
        }
      ],
      summary: [
        "레포트가 막히는 건 쓰기 시작해서예요. 녹음에서 재료를 먼저 꺼내 두면 개요는 30분이면 됩니다.",
        "클로바노트 무료 요약은 15회뿐 — 회차마다 쓰지 말고 단원 단위로 묶어 쓰세요.",
        "개요까지 AI, 문장은 내가. 마지막에 AI 활용 표기를 한 줄 붙이면 끝."
      ],
      copy: {
        label: "레시피 전체 복붙 — 3단계 프롬프트",
        text: "[과제·레포트 30분 컷 — 툴 3개 순서대로]\n\nSTEP 1. 클로바노트 — 강의 녹음\n강의 녹음을 올리고 전사문을 뽑는다.\n- AI 요약은 회차마다 쓰지 말고 단원 3개로 묶어 3번만 (무료 요약 15회 아끼기)\n- 지우기 전에 핵심 3줄은 따로 백업\n- 타임스탬프는 그대로 두기\n\nSTEP 2. 노트북LM — 핵심만 뽑기\n이 전사문에서 시험에 나올 것만 뽑아 줘.\n- 핵심 주장 3개 / 시험 포인트 5개(교수님 표현 그대로) / 헷갈리는 용어 3쌍\n- 전사문에 없는 내용은 추가하지 말 것\n[전사문 붙여넣기]\n\nSTEP 3. 챗GPT — 개요·초안\n위 핵심으로 레포트 개요를 짜 줘.\n- 서론(문제 제기 3문장) → 본론 3개(각 근거 2개) → 결론(내 의견 2문장)\n- 각 항목에 쓸 자료 유형만 적고, 문장은 내가 쓸 자리로 비워 둬\n- 인용은 [출처] 표시만 남기기"
      },
      links: [
        { label: "클로바노트", href: "https://clovanote.naver.com", primary: true },
        { label: "Gemini Notebook", href: "https://notebooklm.google.com" },
        { label: "ChatGPT", href: "https://chatgpt.com" }
      ]
    },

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
        text: "Use the attached photo as the identity reference.\nKeep the exact same face, facial structure, hairstyle, skin tone and expression.\nDo not beautify, slim, age or redraw the face.\n\nChange only two things:\n- outfit: {{outfit}}\n- background: {{background}}\n\nLighting: {{light}}.\nPhotorealistic, 85mm lens, natural skin texture, no text, no watermark.\nIf the face differs from the reference at all, redraw until it matches exactly."
      },
      builder: {
        title: "바꿀 것만 3칸 채우세요 — 얼굴은 그대로 두고",
        fields: [
          { key: "outfit", label: "의상", placeholder: "black turtleneck", fallback: "black turtleneck", examples: ["black turtleneck", "white shirt + beige coat", "navy hoodie"] },
          { key: "background", label: "배경", placeholder: "plain dark studio, no props", fallback: "plain dark studio, no props", examples: ["plain dark studio, no props", "blurred cafe window, morning", "plain white wall"] },
          { key: "light", label: "조명 분위기", placeholder: "soft key light from the left", fallback: "soft key light from the left, subtle rim light on the shoulders", examples: ["soft key light from the left", "warm window light, late afternoon", "cool office ceiling light"] }
        ]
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
        text: "이 노트북의 자료는 {{subject}} 기말고사 범위야.\n범위는 {{scope}}까지고, 내 목표는 {{goal}}이야.\n시험에 나올 개념만 골라서 \"정의 → 왜 중요한지 → 예시\" 순서로 정리해 줘.\n교수님이 강조했거나 반복해서 나온 부분은 문장 앞에 [중요] 표시를 붙여 줘.\n한 개념당 3문장을 넘기지 말고, 표로 묶을 수 있는 건 표로 보여 줘."
      },
      builder: {
        title: "과목과 범위만 넣으면 학습 가이드가 바로 나와요",
        fields: [
          { key: "subject", label: "과목", placeholder: "예: 일반화학", fallback: "일반화학", examples: ["일반화학", "경영정보시스템", "공학수학2"] },
          { key: "scope", label: "시험 범위", placeholder: "예: 7~12주차", fallback: "7~12주차", examples: ["7~12주차", "1~6장", "기말 전체"] },
          { key: "goal", label: "목표", placeholder: "예: 3일 벼락치기", fallback: "3일 벼락치기", examples: ["3일 벼락치기", "개념 이해 먼저", "A+ 목표"] }
        ]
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
        label: "역할 · 조건 · 형식 3칸 템플릿 + 빈칸",
        text: "[역할] 너는 {{major}} 3년차 실무자야. 나는 같은 분야 1학년이라고 생각하고 설명해 줘.\n[조건] 답은 3줄 이내, 전문용어는 한 번 풀어서, 돈·시간이 드는 방법은 빼 줘.\n[형식] 표(항목 / 방법 / 걸리는 시간)로만. 서론·인사말 없이 표부터.\n[말투] {{tone}}\n[내 상황] {{task}}"
      },
      builder: {
        title: "역할·상황·말투 3칸이면 같은 챗봇도 다르게 답해요",
        fields: [
          { key: "major", label: "전공·직무", placeholder: "예: 데이터 분석", fallback: "데이터 분석", examples: ["데이터 분석", "마케팅", "화학공학"] },
          { key: "task", label: "지금 하려는 일", placeholder: "예: 노션으로 과제 관리", fallback: "노션으로 과제 관리", examples: ["노션으로 과제 관리", "공모전 아이디어 정리", "논문 읽는 순서 잡기"] },
          { key: "tone", label: "말투", placeholder: "예: 담백하게", fallback: "담백하게", examples: ["담백하게", "친근하게 반말로", "보고서체로"] }
        ]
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
        text: "[결론 10초]\n저는 {{job}}에 지원합니다. {{story}}에서 (내가 한 일)을 했고, 그 결과 {{result}}입니다.\n\n[근거 50초]\n당시 문제는 (구체적 장면 · 수치)였습니다.\n그래서 (순서 1) → (순서 2) → (순서 3) 순서로 진행했습니다.\n가장 어려웠던 건 (걸림돌)이었고, (판단 기준)으로 넘겼습니다.\n\n[결과·배움 30초]\n결과적으로 (전 · 후 숫자)가 됐습니다.\n이 경험에서 얻은 건 (재사용 가능한 원칙)입니다.\n그래서 {{job}}에서도 같은 방식으로 (적용할 일)을 하겠습니다."
      },
      builder: {
        title: "지원 직무·경험·숫자 3칸이면 90초 답변이 완성돼요",
        fields: [
          { key: "job", label: "지원 직무", placeholder: "예: 데이터 분석 인턴", fallback: "데이터 분석 인턴", examples: ["데이터 분석 인턴", "앱 기획자", "마케팅 서포터즈"] },
          { key: "story", label: "핵심 경험 한 줄", placeholder: "예: 동아리 앱 출시", fallback: "동아리 앱 출시", examples: ["동아리 앱 출시", "공모전 3인 팀 리딩", "과외 6개월"] },
          { key: "result", label: "숫자로 바뀐 결과", placeholder: "예: 가입자 300 → 1,100명", fallback: "가입자 300명에서 1,100명", examples: ["가입자 300 → 1,100명", "리뷰 0 → 42건", "시간 6시간 → 2시간"] }
        ]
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
        text: "You are {{role}}. The scene is {{place}}.\nI am a Korean university student at {{level}} English level. I will order.\nAsk me one question at a time, like size, milk, here or to go. Reply in English only, one or two sentences. Do not correct me during the conversation.\n\n(끝난 뒤)\nList only the expressions I got wrong, with the natural version next to each one."
      },
      builder: {
        title: "상황·장소·내 수준만 바꾸면 같은 프롬프트로 무한 연습",
        fields: [
          { key: "role", label: "상대 역할", placeholder: "a barista at a busy cafe", fallback: "a barista at a busy cafe", examples: ["a barista at a busy cafe", "a professor holding office hours", "a hiring manager at a startup"] },
          { key: "place", label: "장소·상황", placeholder: "Seattle", fallback: "Seattle", examples: ["Seattle", "a campus library", "a video interview"] },
          { key: "level", label: "내 수준", placeholder: "intermediate", fallback: "intermediate", examples: ["beginner", "intermediate", "upper-intermediate"] }
        ]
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
        text: "[레이아웃 이름 6가지 — 프롬프트에 그대로 넣기]\n1. 벤토 그리드 (bento grid) — 칸 크기를 다르게, 모자이크처럼\n2. 스플릿 스크린 (split screen) — 화면을 좌우로 갈라 대비\n3. 빅 넘버 (big number) — 숫자 하나만 화면만 하게\n4. 타임라인 (timeline) — 가로로 순서대로 줄 세우기\n5. 지그재그 (zig-zag) — 사진과 글을 번갈아 엇갈리게\n6. 풀블리드 (full bleed) — 사진을 꽉 채우고 글자를 얹기\n\n[복붙용 프롬프트 — 발표자료 {{slides}}장]\n주제: {{topic}}\n톤: {{tone}}\n{{slides}}장짜리 발표자료를 만들어 줘. 레이아웃은 아래 6개를 섞어서 써.\n- 표지: 풀블리드\n- 문제 제기: 빅 넘버 (핵심 숫자 하나만 크게)\n- 현황: 벤토 그리드 (칸 4개, 크기 다르게)\n- 과정: 타임라인 (3단계)\n- 사례: 지그재그 (사진과 설명 교대)\n- 비교: 스플릿 스크린 (좌: 기존 / 우: 개선)\n한 장에 글자는 3줄 이내, 숫자는 내가 채울 자리만 [ ]로 비워 둬.\n각 장 아래에 어떤 레이아웃을 썼는지 한 줄로 적어 줘.\n\n[결과가 아쉬울 때]\n\"지금 3번(빅 넘버) 레이아웃으로 다시 짜줘. 다른 장은 그대로 둬.\"\n\"5번 장을 지그재그로 바꿔 줘. 사진 자리는 [ ]로 비워 둬.\""
      },
      builder: {
        title: "주제·장수·톤 3칸만 채우면 12장 구성이 바로 나와요",
        fields: [
          { key: "topic", label: "발표 주제", placeholder: "예: 기후테크 창업 아이템", fallback: "기후테크 창업 아이템", examples: ["기후테크 창업 아이템", "교내 셔틀 개선안", "생성형 AI 윤리"] },
          { key: "slides", label: "장수", placeholder: "예: 12", fallback: "12", examples: ["8", "12", "16"] },
          { key: "tone", label: "톤·청중", placeholder: "예: 교수님 앞 5분, 담백하게", fallback: "교수님 앞 5분 발표, 담백하게", examples: ["교수님 앞 5분 발표, 담백하게", "투자자 앞 3분 피칭, 단호하게", "동아리 신입 대상, 친근하게"] }
        ]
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
        text: "[프로젝트 지침 3줄 — 그대로 붙여넣기]\n이 프로젝트는 {{subject}}이고, 범위는 {{scope}}야.\n답은 한국어로, 결론을 첫 줄에 써. 근거는 내가 올린 파일에서만 찾고, 파일 이름과 페이지를 함께 적어.\n파일에 없는 내용이면 추측하지 말고 \"자료에 없음\"이라고 답해. 설명은 {{tone}}.\n\n[파일 5개 배분 — 과목 하나 기준]\n1. 강의자료 (시험 범위만 잘라서)\n2. 과제·평가 안내\n3. 기출·퀴즈\n4. 내 오답 메모\n5. 내가 쓴 초안 또는 교수 피드백\n\n[이전 체크리스트 6단계]\n[ ] 내 GPT 목록에서 옮길 것·버릴 것 나누기\n[ ] 이전 전에 원본 수정 (이전하면 읽기 전용이 되고 삭제도 안 됨)\n[ ] 게시 상태 확인 — 최신 '게시' 버전만 넘어감\n[ ] 마이그레이션 실행 (지침 → 스킬, 지식 파일 → 참조 파일)\n[ ] 안 넘어간 것 다시 만들기 — 맞춤 작업·선택 모델·공유 설정·시작 문구\n[ ] 아래 질문 4개로 이전 전후 비교\n\n[확인용 질문 4개]\n1) \"내가 올린 파일에서 시험 범위만 표로 뽑아 줘. 페이지 번호도 같이.\"\n2) \"이번 과제 채점 기준을 3줄로 요약하고, 내 초안에서 빠진 항목만 짚어 줘.\"\n3) \"지난번처럼, 같은 질문에 같은 형식으로 다시 답해 줘.\"\n4) (핵심) \"자료에 없는 내용은 '자료에 없음'이라고만 답하고, 확인 질문은 하지 마.\""
      },
      builder: {
        title: "프로젝트 지침 앞 두 줄을 내 과목으로 바꿔 쓰세요",
        fields: [
          { key: "subject", label: "과목 / 프로젝트", placeholder: "예: 유기화학 프로젝트", fallback: "유기화학 프로젝트", examples: ["유기화학 프로젝트", "공모전 제출용 앱 기획", "취업 준비"] },
          { key: "scope", label: "범위", placeholder: "예: 기말 7~12주차", fallback: "기말 7~12주차", examples: ["기말 7~12주차", "과제 1~3", "최종 발표까지"] },
          { key: "tone", label: "답변 톤", placeholder: "예: 3줄 이내, 담백하게", fallback: "3줄 이내로 담백하게", examples: ["3줄 이내로 담백하게", "말하듯 친근하게", "보고서체로 단호하게"] }
        ]
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/p/DgzZhcOsUbM/", primary: true },
        { label: "ChatGPT", href: "https://chatgpt.com" }
      ]
    },
    {
      id: "notionai",
      kind: "reel",
      cat: "ai",
      date: "2026-12-12",
      isNew: true,
      title: "노션 AI, 무료로는 안 열립니다",
      sub: "무료 · 플러스 · 학생 인증 모두 체험판",
      thumb: "assets/thumbs/reel-notionai.jpg",
      summary: [
        "노션 AI는 비즈니스(좌석당 월 US$20) 이상에 들어 있습니다. 무료·플러스는 체험판이고, 학생·교사에게 무료로 주는 교육 플랜도 플러스 등급이라 AI는 똑같이 체험판이에요.",
        "무료·플러스에는 남은 AI 횟수를 보여 주는 카운터가 없습니다. 방학 계획표를 만들다 갑자기 멈추는 이유입니다.",
        "결제 없이 쓰는 순서는 역할 나누기예요. 노션은 구조(목표·주차·체크박스), AI는 노션 밖에서. 문장 다듬기만 노션 AI로 남깁니다."
      ],
      copy: {
        label: "방학 계획 프롬프트 + 요금제 확인 3단계",
        text: "[먼저 확인 — 10초]\n설정 → 요금제에서 내 등급(무료·플러스·교육) 확인\n→ AI가 꼭 필요한 작업 3개만 적어 두기\n→ 그 3개를 무료 챗GPT·제미나이로 먼저 해 보기\n\n[4주 방학 계획 뼈대 — 노션 밖 AI에 붙여넣기]\n나는 대학생이고 겨울방학 {{weeks}}주 계획을 짜려고 해.\n조건:\n- 하루 공부 가능 시간은 평일 {{weekday}}시간, 주말 {{weekend}}시간\n- 목표는 {{goal}}\n- 결과는 '주차 / 요일 / 할 일 / 예상 소요' 4열 표로만 출력\n- 표 아래에 이 계획이 무너질 위험 3가지를 한 줄씩\n\n[노션에 붙일 목차 뽑기]\n아래 목표를 노션 페이지 목차로 바꿔 줘.\n- 최상위: 방학 목표 3개\n- 2단계: 주차별 페이지 4개\n- 3단계: 주차 페이지 안에 '체크리스트 / 자료 / 회고' 3개 소제목\n토글 목록 형식으로, 설명 문장 없이 목차만.\n\n[붙일 때]\nAI가 만든 표를 복사 → 노션에서 /표 블록을 만든 뒤 붙여넣기 (빈 문단에 바로 붙이면 한 줄로 뭉개질 수 있어요)\n체크박스는 [ ] 형태로 받아 붙이면 노션 체크박스 목록으로 인식됩니다."
      },
      builder: {
        title: "목표·기간·공부 시간만 넣으면 4주 표가 바로 나와요",
        fields: [
          { key: "goal", label: "방학 목표", placeholder: "예: 전공 복습 + 자격증 1개 + 운동", fallback: "전공 복습 + 자격증 1개 + 운동", examples: ["전공 복습 + 자격증 1개 + 운동", "포트폴리오 1개 완성", "토익 800 + 인턴 지원"] },
          { key: "weeks", label: "기간(주)", placeholder: "예: 4", fallback: "4", examples: ["2", "4", "6"] },
          { key: "weekday", label: "평일 공부 시간", placeholder: "예: 3", fallback: "3", examples: ["2", "3", "5"] },
          { key: "weekend", label: "주말 공부 시간", placeholder: "예: 5", fallback: "5", examples: ["4", "5", "8"] }
        ]
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/p/Dg19_CIMi7O/", primary: true },
        { label: "Notion", href: "https://www.notion.so/pricing" }
      ]
    },

    {
      id: "metamuse",
      kind: "reel",
      cat: "ai",
      date: "2026-12-13",
      isNew: true,
      title: "메타 뮤즈, 가입은 되는데 쿠팡은 막힙니다",
      sub: "막히는 사이트 · 무료 한도 · 첫날 설정",
      thumb: "assets/thumbs/reel-metamuse.jpg",
      summary: [
        "뮤즈는 목표를 말하면 브라우저를 열어 사이트를 오가며 일을 처리하는 에이전트입니다. 12월 10일 한국에 열렸고 기본은 무료예요.",
        "첫날 걸리는 건 요금표가 아니라 사이트 목록입니다. 쿠팡·캐치테이블·네이버는 로그인이나 봇 차단에서 끊기고, 11번가·무신사·G마켓은 가격과 배송비까지 비교됩니다.",
        "결제는 여전히 내 몫입니다. 찾고 담는 것까지만 맡기고, 첫날에는 'AI 모델 개선' 설정을 꺼 두세요. 기본값이 켜짐입니다."
      ],
      copy: {
        label: "막히는 사이트 대조표 + 맡겨도 되는 작업 프롬프트",
        text: "[막히는 사이트 — 2026.12.10 체험기 기준]\n쿠팡: 로그인·본인인증 장벽에서 멈춤\n캐치테이블: 접속 자체 차단\n네이버 쇼핑: 봇 차단 / 네이버 예약: 로그인 단계에서 끊김\n코레일: 조회만 되고 예약 실패\n전화·문자: 한국에서는 실행되지 않음\n\n[되는 곳 — 상품가·배송비까지 비교]\n11번가 · 무신사·29CM · G마켓·옥션 · SSG닷컴 · 롯데온 · 컬리 · CJ온스타일 · 중고나라 · 번개장터\n※ '파트너'라고 결제까지 되는 건 아닙니다. 마지막 결제는 내가 직접 합니다.\n\n[복붙 프롬프트 — 목적·범위·하지 말 것]\n{{task}}를 뮤즈에게 맡길 거야.\n- 범위: {{scope}}\n- 하지 말 것: {{avoid}}\n- 결과는 표로 (이름 / 값 / 출처 링크)\n- 확인이 안 되는 값은 '확인 필요'로 표시하고 추측하지 마\n- 결제·예약·전송은 내 승인 없이 하지 마\n\n[첫날 설정 3단계]\n설정 → 데이터 관리 → 'AI 모델 개선에 도움 주기' 해제 (기본값 켜짐, 끄면 이전 상호작용에도 소급 적용)\n연결은 캘린더 읽기 하나부터, 이메일은 읽기만 허용\n'재설정'은 대화·파일·진행 중 작업을 영구 삭제 — 누르기 전에 한 번 더\n\n[무료 한도 관리]\n매주 새로 채워지고 남은 양은 이월 없음\n큰 작업 하나보다 작은 작업 셋으로 나누기\n무료 한도 숫자는 공식 문서에 없음 (보도 기준 주 1억 토큰)\n\n[맡기면 좋은 예]\n\"저장한 카페 중 성수 근처만 도보 20분 안쪽으로 표로 묶어 줘. 예약은 하지 마.\"\n\"이 주제 국내 기사 5개를 주장·근거·날짜 순으로 표로. 출처 링크는 원문 그대로.\""
      },
      builder: {
        title: "맡길 일·범위·하지 말 것 3칸이면 지시문이 완성돼요",
        fields: [
          { key: "task", label: "맡길 일", placeholder: "예: 이어폰 최저가 비교", fallback: "이어폰 최저가 비교", examples: ["이어폰 최저가 비교", "주말 카페 동선 짜기", "과제 자료조사"] },
          { key: "scope", label: "범위", placeholder: "예: 11번가·무신사·G마켓, 배송비 포함", fallback: "11번가·무신사·G마켓, 배송비 포함", examples: ["11번가·무신사·G마켓, 배송비 포함", "도보 20분 안쪽 5곳", "국내 기사 5개"] },
          { key: "avoid", label: "하지 말 것", placeholder: "예: 결제·장바구니 담기 금지", fallback: "결제와 장바구니 담기는 하지 마", examples: ["결제와 장바구니 담기는 하지 마", "예약·DM 발송은 하지 마", "자료에 없는 내용 만들지 마"] }
        ]
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/p/Dg4i9S5SZp1/", primary: true },
        { label: "Meta Muse", href: "https://muse.ai" }
      ]
    },

    {
      id: "dotpopup",
      kind: "reel",
      cat: "ai",
      date: "2026-12-14",
      isNew: true,
      title: "닷생본부 나흘, 집에선 그 탭이 없습니다",
      sub: "예약은 1인 1회 · 닷은 플러스 이상",
      thumb: "assets/thumbs/reel-dotpopup.jpg",
      summary: [
        "챗GPT 팝업 닷생본부는 12월 17일~20일 나흘, 성수동 쎈느에서 11시~20시에 열립니다. 입장권을 따로 판다는 공지는 없어요.",
        "예약은 네이버 지도에서, 일반 입장과 닷생 토크 중 하나만 행사 기간 통틀어 1인 1회입니다. 토크는 18일부터 하루 두 번, 회차 40분.",
        "안에서 만지는 닷츠(닷)는 Free·Go에 없고 Plus·Pro에 있습니다. 체험은 무료지만 집에 와서 이어 쓰는 값은 따로라는 뜻이에요."
      ],
      copy: {
        label: "방문 체크리스트 10줄 + 물어볼 프롬프트 3종",
        text: "[빈칸을 채우면 지시문이 완성됩니다]\n{{task}}을(를) 닷에게 맡길 거야.\n- 범위: {{scope}}\n- 하지 말 것: {{avoid}}\n- 결과는 표로 (항목 / 값 / 출처)\n- 확인이 안 되는 값은 '확인 필요'로 표시하고 추측하지 마\n- 결제·예약·전송은 내 승인 없이 하지 마\n\n[방문 전 체크리스트 10줄]\n① 네이버 지도에서 남은 회차 확인\n② 일반 입장 / 닷생 토크 중 무엇을 예약했는지 확인\n③ 토크를 골랐다면 날짜·시각·크리에이터 캡처 (18~20일, 하루 두 회차, 40분)\n④ 못 가게 되면 미리 취소 (자리는 실시간으로 풀립니다)\n⑤ 예약을 못 했다면 현장 대기 등록 시간 정하기 (11시 직후·19시 이후가 덜 붐빕니다)\n⑥ 집에서 쓸 계정이 Free·Go인지 Plus·Pro인지 확인\n⑦ 현장에서 결제·예약을 시키지 않겠다고 미리 정하기\n⑧ 만 18세 이상 계정인지 확인 (닷 탭은 성인 계정 조건)\n⑨ 현장 참여 방식은 예약·현장 안내를 따라가기\n⑩ 굿즈·캡슐 뽑기는 재고에 따라 조기 종료될 수 있음\n\n[현장에서 물어볼 프롬프트 3종 — '하지 마'를 꼭 붙이세요]\n① 이번 방학 4주 동안 아침 30분씩 운동하는 계획을 짜 줘. 내 수업은 오전 10시부터야. 주말은 빼고 평일만. 식단은 건드리지 마. 요일/시간/할 일 표로.\n② 겨울방학에 시작할 취미 세 개를 비용·준비물·주 1회 기준으로 표로 비교해 줘. 3만 원 이하만. 결제는 하지 마. 가격이 확인 안 되면 '확인 필요'로 표시하고 추측하지 마.\n③ 2월에 갈 1박 2일 국내 여행 후보 세 곳을 예산 20만 원으로 비교해 줘. 이동 시간과 총비용을 표로. 예약은 하지 말고 링크만 남겨 줘.\n\n[닷 첫 설정 4가지 — 집에 와서 10분]\n1) 찾는 위치: PC는 chatgpt.com/dots, 모바일 앱은 닷(dot) 탭\n2) 요금제: 닷은 Plus·Pro에 있음. Free·Go에는 없음\n3) 설정 → 데이터 관리 → 'AI 모델 개선에 도움 주기' 해제 (기본값 켜짐, 끄면 이전 상호작용에도 소급)\n4) 연결은 캘린더 읽기 하나부터, 이메일은 읽기만 허용\n※ '재설정'은 대화·파일·진행 중 작업을 영구 삭제합니다. 누르기 전에 한 번 더.\n\n[무료 한도 관리]\n한시적으로 늘어난 작업량 한도는 줄어들 수 있음\n한도에 닿으면 대화는 계속되지만 새 작업은 시작되지 않음\n큰 작업 하나보다 작은 작업 셋으로 나누기\n결제·예약·전송은 승인 없이 진행되지 않음 — 그래도 지시문에 '하지 마'를 한 줄"
      },
      builder: {
        title: "닷에게 맡길 일·범위·하지 말 것 3칸이면 지시문이 완성돼요",
        fields: [
          { key: "task", label: "맡길 일", placeholder: "예: 방학 4주 운동 계획", fallback: "방학 4주 운동 계획", examples: ["방학 4주 운동 계획", "취미 세 개 비교", "1박 2일 여행 후보"] },
          { key: "scope", label: "범위", placeholder: "예: 평일만, 아침 30분", fallback: "평일만, 아침 30분", examples: ["평일만, 아침 30분", "3만 원 이하 세 개", "예산 20만 원 세 곳"] },
          { key: "avoid", label: "하지 말 것", placeholder: "예: 식단은 건드리지 마", fallback: "결제와 예약은 하지 마", examples: ["결제와 예약은 하지 마", "식단은 건드리지 마", "확인 안 되는 값은 추측하지 마"] }
        ]
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/p/Dg7HimFNpup/", primary: true },
        { label: "닷 열어 보기", href: "https://chatgpt.com/dots" }
      ]
    },

    {
      id: "geminagent",
      kind: "reel",
      cat: "ai",
      date: "2026-12-15",
      isNew: true,
      title: "제미나이 에이전트, 탭이 안 보인다면 계정부터",
      sub: "18세 이상 개인 계정 · 한도는 컴퓨팅",
      thumb: "assets/thumbs/reel-geminagent.jpg",
      summary: [
        "구글이 12월 14일 개인용 AI 에이전트를 미국·한국·캐나다·호주에 무료로 열었습니다. 한국은 첫 출시국 중 유일한 비영어권입니다.",
        "탭이 안 보이는 이유는 성능이 아니라 계정입니다. 만 18세 이상 개인 구글 계정이어야 하고, 직장·학교·감독 대상 계정에서는 이 기능을 쓸 수 없습니다.",
        "한국에서 결제·전화·문자는 아직 안 됩니다. 무료지만 한도는 태스크와 같은 컴퓨팅 기준(동시 15개·5시간 갱신)입니다."
      ],
      copy: {
        label: "계정 점검 5단계 + 요청 프롬프트 6종",
        text: "[계정·설정 점검 5단계 — 탭이 안 보일 때]\n1) 지금 로그인한 계정이 개인 계정인가 (프로필에 직장·학교 표시 없음)\n2) 만 18세 이상인가 (감독 대상 계정 아님)\n3) Gemini 기록이 켜져 있나\n4) 태스크가 켜져 있나\n5) 그래도 없으면 앱 최신 버전 + 하루 이틀 대기 (순차 배포)\n※ 1번에서 걸리면 나머지는 볼 필요 없음 — 직장·학교 계정은 기능 자체가 열리지 않습니다.\n\n[여는 순서 — 5분]\ngemini.google.com 또는 앱 → 왼쪽 메뉴 '에이전트' → 태스크 켜기 → 개인 인텔리전스로 Gmail·캘린더·드라이브 연결 → 권한은 '한 번 허용'부터\n연결을 건너뛰면 읽기 전용이라 일정도 메일 초안도 안 됩니다.\n\n[요청 프롬프트 6종 — '보내지 마 / 먼저 보여 줘'를 꼭 붙이세요]\n① 남은 과제 3개를 금요일까지 하루 계획으로 캘린더에. 넣기 전에 먼저 표로 보여 줘.\n② 받은편지함에서 이번 주 마감 메일만 표로. 답장은 초안만 만들고 보내지는 마.\n③ 방학 4주 계획을 주 단위 표로. 수업·알바 시간은 캘린더 보고 피해 줘.\n④ 노트북 추천을 80만 원 이하 5개로 비교표. 결제는 하지 마.\n⑤ 라이브로 보여 주는 사진들 목차로 정리해서 문서로 저장해 줘.\n⑥ 매일 아침 8시에 일정 충돌과 마감 임박만 3줄로. 광고성 메일은 빼고.\n\n[맡길 일·범위·하지 말 것 — 빈칸을 채우면 지시문 완성]\n맡길 일: {{task}}\n- 범위: {{scope}}\n- 하지 말 것: {{avoid}}\n- 결과는 표로 (항목 / 값 / 출처 링크)\n- 확인이 안 되는 값은 '확인 필요'로 표시하고 추측하지 마\n- 결제·예약·전송은 내 승인 없이 하지 마\n\n[한도 관리]\n동시 실행 15개 / 5시간마다 갱신 / 주간 한도 있음\n큰 작업 하나보다 작은 작업 셋\n트래픽 몰리면 무료 사용자가 먼저 줄어듦\n요금제 배수: AI Plus 2배 · AI Pro 4배 · AI Ultra 5~20배\n\n[승인 설정]\n허용 안 함 / 한 번 허용 / 항상 허용 — 처음엔 '한 번 허용'\n'항상 허용'은 에이전트 대화뿐 아니라 일반 태스크 대화에도 적용됩니다.\n\n[한국에서 안 되는 것]\n구글 페이 결제(미국만) · 업체 전화(미국·캐나다·호주) · 문자 연동(미국 모바일)\n되는 건 찾고 정리하고 초안까지 — 마지막 결제 버튼만 없습니다.\n\n[알아 두면 덜 헤매는 것]\n에이전트 대화는 링크로 공유되지 않음 (팀플 자료는 Docs·Sheets로 저장)\n대화를 지우면 그 안의 일정·하위 작업도 삭제, 드라이브 문서와 다른 채팅은 남음\n모델 선택 메뉴 없음 — Gemini 4 Hydrogen 자동"
      },
      builder: {
        title: "맡길 일·범위·하지 말 것 3칸이면 지시문이 완성돼요",
        fields: [
          { key: "task", label: "맡길 일", placeholder: "예: 이번 주 마감 정리", fallback: "이번 주 마감 정리", examples: ["이번 주 마감 정리", "방학 4주 계획", "과제 자료조사"] },
          { key: "scope", label: "범위", placeholder: "예: 받은편지함, 이번 주만", fallback: "받은편지함, 이번 주만", examples: ["받은편지함, 이번 주만", "평일 저녁 2시간", "국내 기사 5개"] },
          { key: "avoid", label: "하지 말 것", placeholder: "예: 발송·결제는 하지 마", fallback: "발송과 결제는 하지 마", examples: ["발송과 결제는 하지 마", "캘린더에 바로 넣지 마", "확인 안 되는 값은 추측하지 마"] }
        ]
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/p/Dg9tjaQPhZF/", primary: true },
        { label: "Gemini", href: "https://gemini.google.com" }
      ]
    },

    {
      id: "kling45",
      kind: "reel",
      cat: "ai",
      date: "2026-12-16",
      isNew: true,
      title: "클링 AI 4.5, 무료엔 45초가 안 보입니다",
      sub: "Basic 잠김 · 45초 1080p $3.87 · 초안 먼저",
      thumb: "assets/thumbs/reel-kling45.jpg",
      summary: [
        "12월 14일 클링 AI가 Kling 4.5 Preview를 열었습니다. 3~45초를 한 번에, 480p 초안으로 먼저 확인하고 1080p로 마무리하는 초안 모드까지 붙었습니다.",
        "Basic(무료)에는 아직 열리지 않습니다. Standard 이상 구독자만 쓸 수 있고 지금은 웹·데스크톱만이며, 크레딧만 따로 사도 구독 혜택은 열리지 않습니다.",
        "출시 주간 기준 45초는 480p 초안 $0.63 + 1080p $3.24 = $3.87. 체험 화면 기준 1080p 45초는 675크레딧으로 Standard 월 크레딧 660개를 넘습니다."
      ],
      copy: {
        label: "45초 프롬프트 4종 + 비용표 + 해지 경로",
        text: "[45초 프롬프트 템플릿 — 길이·비율 → 샷 → 카메라 → 소리 → 대사]\n① 과제·발표 오프닝 (15초 · 16:9)\n15초, 16:9. 도서관 책상 위 노트북을 여는 클로즈업으로 시작. 책을 덮고 카메라가 뒤로 빠지며 창가로 이동. 비 오는 창밖, 잔잔한 피아노. 마지막 3초에 \"드디어 끝났다\"를 한국어로 중얼거리게.\n② 공모전·발표 본편 (30초 · 16:9)\n30초, 16:9. [주제]를 소개하는 3장면. 1) 문제 상황 — 스마트폰 화면을 들여다보는 손 클로즈업, 카메라 고정. 2) 해결 장면 — 노트북 앞 표를 정리하는 옆모습, 카메라가 왼쪽에서 오른쪽으로. 3) 마무리 — 화면을 덮고 웃는 클로즈업. 밝은 로파이 피아노. 한국어 내레이션은 1)에서만 두 문장.\n③ 모집 숏폼 (20초 · 9:16)\n20초, 9:16. 계단을 내려오는 발 클로즈업 → 회의실 문을 여는 장면, 카메라가 뒤에서 따라간다. 마지막 3초는 포스터를 들고 \"같이 할 사람\" 한국어 한 마디.\n④ 10초 테스트 (10초 · 9:16)\n10초, 9:16. 책상 위 커피잔 클로즈업, 김이 올라온다. 카메라가 천천히 당기며 창밖으로 포커스 이동. 소리 없음.\n\n[길이별 비용 — 출시 주간 시작가 · 480p $0.014/초 · 1080p $0.072/초]\n10초 $0.14 / $0.72 / 합계 $0.86\n15초 $0.21 / $1.08 / 합계 $1.29\n20초 $0.28 / $1.44 / 합계 $1.72\n30초 $0.42 / $2.16 / 합계 $2.58\n45초 $0.63 / $3.24 / 합계 $3.87\n1080p로 네 번 $12.96 vs 480p 세 번 + 1080p 한 번 $5.13\n체험 화면 기준 크레딧: 480p 초당 4 · 1080p 초당 15 → 45초 1080p = 675크레딧\n\n[여는 순서 6단계]\nkling.ai 로그인 → Video Generation → Keyframes → Kling 4.5 Preview → 길이 3~45초·비율 선택(첫·끝 프레임 가능) → 480p Draft 먼저 → 고른 테이크만 1080p\n\n[해지 경로 3가지]\n웹(Stripe): Profile → Manage Plan → Cancel Subscription\niPhone·iPad: 설정 → 내 이름(Apple ID) → 구독 → Kling AI → 구독 취소\nAndroid: Google Play → 프로필 → 결제 및 정기 구독 → 정기 구독 → Kling AI → 해지\n갱신 이틀 전에 끝내기 · 자동 충전은 Profile → Credits → Auto-Recharge Management에서 따로 끄기 · 활성화된 결제는 환불 불가\n\n[플랜 가격 — 월간 · USD · 세금 별도 · 첫 달 가격은 1회만]\nBasic $0 (월 크레딧 없음)\nStandard $6.99 → $8.80 · 660크레딧\nPro $25.99 → $32.56 · 3,000크레딧\nPremier $144.99 → $181.99 · 18,000크레딧\nUltra+ $432.99 → $544.99 · 57,000크레딧\n\n[맡길 일·범위·하지 말 것 — 빈칸을 채우면 지시문 완성]\n맡길 일: {{task}}\n- 범위: {{scope}}\n- 하지 말 것: {{avoid}}\n- 길이·비율을 첫 줄에 적고, 샷 → 카메라 → 소리 → 대사 순서로\n- 480p 초안으로 먼저 뽑고, 고른 테이크만 1080p로\n- 생성 버튼에 뜨는 예상 크레딧을 매번 확인\n- 결제·구독은 내 승인 없이 하지 마"
      },
      builder: {
        title: "맡길 일·범위·하지 말 것 3칸이면 지시문이 완성돼요",
        fields: [
          { key: "task", label: "맡길 일", placeholder: "예: 발표 오프닝 15초", fallback: "발표 오프닝 15초", examples: ["발표 오프닝 15초", "동아리 모집 숏폼", "공모전 소개 영상"] },
          { key: "scope", label: "범위", placeholder: "예: 16:9, 한국어 내레이션", fallback: "16:9, 한국어 내레이션", examples: ["16:9, 한국어 내레이션", "9:16, 20초", "10초 테스트"] },
          { key: "avoid", label: "하지 말 것", placeholder: "예: 결제·구독은 하지 마", fallback: "결제와 구독은 하지 마", examples: ["결제와 구독은 하지 마", "글자·로고는 넣지 마", "확인 안 되는 값은 추측하지 마"] }
        ]
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/p/DhAR63nhKVl/", primary: true },
        { label: "Kling AI", href: "https://kling.ai" }
      ]
    },

    {
      id: "nanobanana3",
      kind: "reel",
      cat: "ai",
      date: "2026-12-17",
      isNew: true,
      title: "나노바나나 3 무료, 슬라이드 안에선 안 됩니다",
      sub: "무료 4장·1K · 연산량 4%/7% · 문서는 AI Pro",
      thumb: "assets/thumbs/reel-nanobanana3.jpg",
      summary: [
        "12월 8일 공개된 나노바나나 3는 만 18세 이상이면 무료 계정에서도 씁니다. 물체만 골라 고치기, 레이어 분리, 투명 배경, 8K 업스케일이 붙었습니다.",
        "무료는 한 번에 4장, 다운로드는 1K까지입니다. 한도는 장수가 아니라 연산량이라 5시간마다 회복하고 주간 한도가 따로 있습니다. 12월 9일 실측은 새 이미지 1장 4%, 물체 수정 1회 7%였습니다.",
        "무료 계정은 구글 문서·슬라이드·드라이브 안에서 나노바나나 3를 부를 수 없습니다. AI Pro 이상 + 지금은 영어로만 됩니다."
      ],
      copy: {
        label: "한글 텍스트·인포그래픽·교정 프롬프트 8종 + 한도 체크리스트",
        text: "[나노바나나 3 — 무료의 경계 한눈에]\n- 무료: 만 18세 이상, 한 번에 4장, 다운로드 1K, 한도 표준\n- AI Plus(월 7,500원): 2K, 한도 2배, 문서 안 생성 불가*\n- AI Pro(월 29,000원): 한 번에 10장, 2K, 한도 4배, 문서·슬라이드·드라이브·Pics 가능(영어)\n- Ultra: AI Pro의 5배(월 119,000원) 또는 20배(월 300,000원)\n- 한도는 장수가 아니라 연산량 — 5시간마다 회복 + 주간 한도 있음\n- 12월 9일 무료 계정 실측: 새 이미지 1장 4% · 물체 수정 1회 7% (5시간마다 새 이미지만 25장 안팎)\n- 확인 경로: 웹 왼쪽 아래 설정 → 사용량 한도 / 앱 왼쪽 위 메뉴 → 오른쪽 아래 설정 → 사용량 한도\n*AI Plus의 '한 번에 4장'은 발표문에 따로 적혀 있지 않아 무료와 같게 본 값입니다.\n\n[한글 텍스트·인포그래픽·교정 복붙 프롬프트 8종]\n공통: 프롬프트 끝에 \"나머지는 그대로\"를 붙이기 · 새 채팅에서 시작 · 한 번에 4장을 뽑아 비교하고 고른 안만 수정\n① 발표 표지 (16:9)\n16:9 발표 표지. 어두운 남색 배경, 가운데에 흰색 제목 자리만 비워 두고, 오른쪽 아래에 작은 톱니바퀴 아이콘. 사진이 아니라 편집 디자인 느낌으로. 글자는 넣지 말고 제목이 들어갈 빈 공간만 남겨 줘.\n② 한글 인포그래픽 (3단 도식)\n16:9 인포그래픽. 가로 3칸 흐름: 왼쪽 '문제', 가운데 '해결', 오른쪽 '결과'. 각 칸에 아이콘 하나 + 한글 제목 한 줄씩, 위에서 읽히게. 남색 배경, 강조색 1가지. 작은 설명 문장은 넣지 말고 제목만. 나머지는 단순하게.\n③ 타임라인·흐름도 다이어그램\n16:9 다이어그램. 왼쪽에서 오른쪽으로 화살표 4개가 이어지는 순서도. 각 단계 위에 한글 라벨 한 줄, 아래에 숫자만. 여백을 넉넉히, 선은 가늘게. 사진·사람·로고는 넣지 마. 나머지는 그대로.\n④ 한글 문구 교정 (한 요소만)\n이미지에서 가운데 제목의 '기존 문구'를 '새 문구'로 바꿔 줘. 글꼴 느낌과 크기, 자리, 색은 그대로 두고 철자와 띄어쓰기만 맞춰. 나머지는 그대로.\n⑤ 팀 로고·피사체 누끼 (투명 배경)\n첨부한 이미지에서 가운데 로고(또는 인물)만 떼어 내고 배경을 투명하게 해 줘. 원본의 색과 가장자리는 그대로 유지. 가려진 부분은 자연스럽게 채워.\n⑥ 포스터·슬라이드 문구 교체 (레이어 분리)\n첨부한 포스터를 배경·사물·글자 레이어로 나눠 줘. 그다음 맨 아래 문구만 '새 문구'로 바꾸고 레이아웃은 유지해. 새로 디자인하지 말고 글자만 바꿔. 나머지는 그대로.\n⑦ 헥스 색·폰트 이름으로 맞추기\n이미지에서 가운데 도형만 브랜드 색 #2F6BFF 계열로 바꾸고, 제목 글꼴은 'Pretendard' 느낌의 산세리프로 맞춰 줘. 조명과 그림자, 나머지 요소는 그대로 둬.\n⑧ 참조 이미지로 스타일 고정 (커스텀 스타일)\n첨부한 참조 이미지 두 장의 톤(배경색·여백·글자 크기 비율)을 기준으로 같은 시리즈의 다음 장 이미지를 만들어 줘. 내용만 바꾸고 톤은 참조 이미지와 똑같이. 글자는 제목 한 줄만.\n\n[무료 한도 관리 체크리스트 10줄]\n[ ] 만 18세 이상 계정인지 확인\n[ ] 제미나이 앱 이미지 메뉴에서 나노바나나 3가 뜨는지 확인\n[ ] 한 번에 4장까지 뽑아 나란히 비교\n[ ] 새 이미지(4%)보다 한 요소 수정(7%)이 비싸다는 걸 알고, 다시 뽑기부터 줄이기\n[ ] 긴 대화 끝이 아니라 새 채팅에서 요청\n[ ] 무료 다운로드는 1K — 인쇄면 2K 이상 고려\n[ ] 설정 → 사용량 한도에서 남은 양과 다시 열리는 시각 확인\n[ ] 5시간 회복 외에 주간 한도가 따로 있다는 것 기억\n[ ] 시험 전날처럼 몰릴 때 무료 한도가 먼저 줄 수 있어 미리 뽑아 두기\n[ ] 결과물에 SynthID·C2PA 기록이 남는다는 것 확인\n\n[Workspace에서 우회하는 실전 루틴 — 무료 계정]\n1) 제미나이 앱 이미지 메뉴에서 4장을 뽑아 비교하고 표지는 한 장만 고르기\n2) 고른 안만 \"가운데 글자만 흰색으로\"처럼 한 요소씩 수정 + \"나머지는 그대로\"\n3) 파일로 내려받기 — 1K는 화면 발표용, A4 300dpi(2,480×3,508px)는 2K 이상\n4) 슬라이드에서는 삽입 → 이미지로 파일을 올리기 (투명 PNG도 같은 방식)\n5) 문구가 바뀌면 슬라이드에서 고치지 말고 앱에서 그 부분만 다시 수정해 교체\n문서 안에서 바로 쓰려면 AI Pro(월 29,000원) 이상 + 영어 화면이 필요합니다.\n\n[빈칸 채우기 지시문]\n맡길 일: {{task}}\n- 범위: {{scope}}\n- 하지 말 것: {{avoid}}\n- 프롬프트 끝에 \"나머지는 그대로\"를 붙이기\n- 4장을 먼저 뽑아 비교하고, 고른 안은 한 요소씩만 수정\n- 긴 대화 끝이 아니라 새 채팅에서 요청\n- 결제·구독은 내 승인 없이 하지 마\n\n[나노바나나 3 vs 나노바나나 프로 — 다른 모델]\n- 정식 모델: gemini-nano-banana-3 (2026.12.08) vs Gemini 3 Pro Image (2025.11)\n- 레이어 분리·투명 배경: 지원 vs 없음\n- 해상도: 1K·2K → 8K 업스케일 vs 1K·2K → 4K\n- API 이미지 1장(1K): 약 0.034달러 vs 약 0.134달러\n- 한 장 완성도 → 프로 · 여러 번 고치기 → 3 · '나노바나나 3 프로'라는 모델은 없음\n- 만 18세 미만은 이전 세대 모델로 생성 · 한도는 예고 없이 바뀔 수 있음"
      },
      builder: {
        title: "맡길 일·범위·하지 말 것 3칸이면 지시문이 완성돼요",
        fields: [
          { key: "task", label: "맡길 일", placeholder: "예: 발표 표지 16:9", fallback: "발표 표지 16:9", examples: ["발표 표지 16:9", "한글 인포그래픽 3단", "팀 로고 누끼"] },
          { key: "scope", label: "범위", placeholder: "예: 남색 배경, 제목 자리만 비우기", fallback: "남색 배경, 제목 자리만 비우기", examples: ["남색 배경, 제목 자리만 비우기", "16:9, 강조색 1가지", "투명 배경 PNG"] },
          { key: "avoid", label: "하지 말 것", placeholder: "예: 결제·구독은 하지 마", fallback: "결제와 구독은 하지 마", examples: ["결제와 구독은 하지 마", "글자·로고는 넣지 마", "새로 뽑지 말고 수정만"] }
        ]
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/reel/DhC1oSXAysm/", primary: true },
        { label: "Gemini", href: "https://gemini.google.com" }
      ]
    },

    {
      id: "claudevoice",
      kind: "reel",
      cat: "ai",
      date: "2026-12-18",
      isNew: true,
      title: "클로드 음성, 커서 두고 말했더니 안 되는 칸이 있었습니다",
      sub: "퀵 라이트 무료 · 터미널·비밀번호 제외 · 통역은 Pro",
      thumb: "assets/thumbs/reel-claudevoice.jpg",
      summary: [
        "12월 17일 앤트로픽이 클로드 데스크톱에 퀵 라이트(quick write)를 베타로 열었습니다. 커서를 두고 오른쪽 ⌘(윈도·리눅스는 오른쪽 Ctrl)을 누른 채 말하면 그 자리에 글이 들어가고, 무료 요금제도 됩니다.",
        "안 되는 곳도 분명합니다. 터미널·비밀번호 칸·보안 필드에는 입력되지 않고, 코드 에디터는 여러 줄이면 Copy 버튼이 뜹니다. 받아쓰기는 60개 언어, '정리'가 기본으로 켜져 있고 2분이 지나면 스스로 멈춥니다.",
        "같은 날 폰 실시간 통역도 열렸는데 Pro·Max·Ultra 전용, 아이폰·안드로이드 앱에서만입니다. 한국어 포함 50개 언어이고, 받아쓰기·음성 대화 50개 언어는 무료 포함입니다."
      ],
      copy: {
        label: "허용/제한 앱 표 + 단축키 + 통역 4단계 + 프롬프트 6종",
        text: "[클로드 음성 — 허용/제한 앱 표 (공식 도움말)]\n- 입력됨: 메일·메신저 입력창 / 문서 편집기·노션 같은 웹 입력창\n- 입력칸 없는 화면: 말한 내용이 클립보드로 복사\n- 안 됨: 터미널 · 비밀번호 관리자·보안 필드 · '절대 입력 금지' 목록 앱 · 클로드 데스크톱 미리보기·임베드\n- 코드 에디터(여러 줄): 입력 대신 Copy 버튼 / 아티팩트·인시그니토 채팅: 받아쓰기만\n- 구글 독스: 바꿀 문장을 입력창에 붙여넣기 / 브라우저로 연 claude.ai·claude.com 페이지는 읽지 않음\n\n[단축키]\n- 맥: 오른쪽 ⌘ 누른 채 말하기 / 윈도·리눅스(X11): 오른쪽 Ctrl 누른 채 말하기\n- 취소: Esc (정리 중이었다면 정리 전 원문 입력) / 자동 중지: 2분\n- 선택한 글을 고쳐 달라고 말하기: Speak 단축키\n\n[켜는 순서 5단계]\n1) 클로드 데스크톱 앱 19.28495.0 이상으로 올리기 (맥은 macOS 14 이상)\n2) 설정 → Desktop app → Quick write → Dictate anywhere 켜기\n3) 맥은 접근성·마이크 권한 허용\n4) 리눅스는 X11만 지원 · 웨일랜드 미지원\n5) 관리 기기면 관리자가 켤 때까지 꺼져 있음 · Team·Enterprise 미지원\n\n[실시간 통역 4단계 — Pro·Max·Ultra / 아이폰·안드로이드 앱만]\n1) 새 채팅에서 '프랑스어 하는 사람과 대화하고 싶어'처럼 요청\n2) 뜨는 카드에서 두 언어 확인 · 필요하면 바꾸기\n3) 상대에게 AI가 통역 중이고 대화가 텍스트로 저장된다고 먼저 알리기\n4) 폰을 사이에 두고 Start — 턴마다 버튼 누를 필요 없음\n- 이어폰을 꽂아도 폰 스피커·마이크 사용 / 잠가도 끝남\n- 채팅에 'English and French'로 남고 이어서 메시지 보내기는 불가\n- 오디오는 텍스트로 바꾼 뒤 삭제 · 학습에 쓰지 않음\n- 의료·법률·긴급 상황에는 쓰지 말 것\n\n[요금 경계 — 2026-12-18 확인 · 미국 달러, 부가세 별도]\n- 무료: 퀵 라이트 가능 · 받아쓰기 60개 · 음성 대화 50개 · 통역 불가 · 음성 작업 지시 불가 · 한도 제한적\n- Pro 월 20달러(연 결제 월 17달러): 통역·음성 작업 지시 가능 · 한도 1배\n- Max 월 100달러: 통역·음성 작업 지시 · 한도 5배 / Ultra 월 200달러\n- 퀵 라이트는 채팅 기록에 안 떠도 사용량 한도에 들어갑니다\n\n[복붙 프롬프트 6종]\n① 리포트 단락 다듬기\n아래 문단을 더 짧고 단단하게 다듬어 줘. 뜻은 그대로, 문장은 세 개 이하로, 존댓말은 유지해. [문단 붙여넣기]\n② 교수님 메일 초안\n교수님께 보낼 메일 초안을 써 줘. 상황: 목요일 약속은 괜찮지만 혼자 2시로 미룰 수 있는지 정중하게 여쭤보는 것. 첫 문장에 감사, 마지막에 번거롭게 해 죄송하다는 한 줄. 제목 한 줄 + 본문 세 문장으로.\n③ 90초 발표 대본\n이 발표 슬라이드 순서대로 90초 구두 발표 대본을 써 줘. 슬라이드당 두 문장, 숫자는 내가 준 것만 그대로 써. 말하듯이 짧게 끊어 써 줘.\n④ 통역 시작 전 상대에게 건넬 한 문장\n영어를 못 하는 친구가 프랑스어 하는 사람과 대화할 거야. 실시간 통역을 쓸 건데, 상대에게 'AI가 통역 중이고 대화가 텍스트로 저장된다'는 걸 먼저 알리는 영어 한 문장을 정중하게 만들어 줘.\n⑤ 맞춤법만 고치기\n아래 문장에서 맞춤법과 띄어쓰기만 고쳐 줘. 표현과 문장 순서는 바꾸지 마. [붙여넣기]\n⑥ 선택한 글 줄이기\n줄여 줘. 뜻은 그대로, 두 문장으로.\n※ 서식을 가진 글을 고치면 링크·굵게·목록이 사라진 일반 텍스트로 들어갑니다.\n\n[켜기 전 5분 점검 체크리스트 10줄]\n[ ] 데스크톱 앱 19.28495.0 이상 · 맥 macOS 14 이상\n[ ] 설정 → Desktop app → Quick write → Dictate anywhere 켜기\n[ ] 맥은 접근성·마이크 권한 허용\n[ ] 오른쪽 ⌘ / 오른쪽 Ctrl 누른 채 말하기\n[ ] '정리'가 기본 켜짐 — 원문이 필요하면 Clean up dictation 끄기\n[ ] 비밀번호 칸·터미널에는 입력되지 않음\n[ ] 서식 있는 글을 고치면 서식이 사라짐\n[ ] 사용량 한도에 포함 — 무료면 길게 부르지 않기\n[ ] 통역은 Pro 이상 + 폰\n[ ] 통역 전에 상대에게 AI 통역 중임을 먼저 알리기\n\n[남는 것·안 남는 것]\n- 화면 캡처 안 함 · 오디오 저장 안 함 · 학습에 쓰지 않음(안전 검토 표시 제외)\n- 요청과 정리된 문장은 설정 → Privacy에 남고 확인·삭제 가능\n- 단축키를 누르면 자주 쓰는 단어 최대 30개가 바로, 오디오는 0.7초 뒤 전송 — 첫 음절 주의\n- 선택 텍스트가 없으면 창 안 글을 읽어도 되는지 먼저 물음 · '항상 허용'은 앱의 모든 창·사이트에 적용\n\n[빈칸 채우기 지시문]\n맡길 일: {{task}}\n- 범위: {{scope}}\n- 하지 말 것: {{avoid}}\n- 목적은 '쓰기'가 아니라 '옮겨 적기' — 리포트 뼈대는 채팅으로 먼저\n- 인용·링크가 들어간 문장은 손으로 고치기 (서식이 사라짐)\n- 결제·구독은 내 승인 없이 하지 마"
      },
      builder: {
        title: "맡길 일·범위·하지 말 것 3칸이면 지시문이 완성돼요",
        fields: [
          { key: "task", label: "맡길 일", placeholder: "예: 기말 리포트 단락 다듬기", fallback: "기말 리포트 단락 다듬기", examples: ["기말 리포트 단락 다듬기", "교수님께 보낼 메일 초안", "90초 발표 대본"] },
          { key: "scope", label: "범위", placeholder: "예: 노션 단락, 뜻은 그대로", fallback: "노션 단락, 뜻은 그대로", examples: ["노션 단락, 뜻은 그대로", "존댓말, 세 문장 이하", "슬라이드당 두 문장"] },
          { key: "avoid", label: "하지 말 것", placeholder: "예: 결제·구독은 하지 마", fallback: "결제와 구독은 하지 마", examples: ["결제와 구독은 하지 마", "인용·링크는 건드리지 마", "표현은 바꾸지 마"] }
        ]
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/reel/DhFaNAkBfRI/", primary: true },
        { label: "Claude", href: "https://claude.ai" }
      ]
    },

    {
      id: "naverbird",
      kind: "reel",
      cat: "ai",
      date: "2026-12-19",
      isNew: true,
      title: "네이버 버드 초대, '지금은 자리가 없어요'가 떴다면",
      sub: "초대 7일 · 자리 열린 뒤 24시간 · 오전 4시 초기화",
      thumb: "assets/thumbs/reel-naverbird.jpg",
      summary: [
        "12월 16일 출시한 네이버 AI 에이전트 '버드'는 무료입니다. 만 19세 이상, 실명 인증 개인 아이디와 휴대폰 본인 인증이 필요하고 PC·태블릿 앱은 아직 없습니다. 자리가 없으면 대기 명단에 오르고 순번은 공개되지 않습니다.",
        "기다리는 기준은 세 가지입니다. 초대 링크는 만든 날부터 7일, 자리가 열린 뒤 가입은 24시간 안(알림을 본 시점이 아님), 사용량은 매일 오전 4시에 초기화됩니다. 대기 취소를 누르면 맨 뒤로 갑니다.",
        "네이버 쇼핑·예약·지도·캘린더·메일이 자체 API로 붙어 있고, 결제·메일 발송·예약 변경은 확인 후 진행, 송금·이체·정기결제 해지는 버드가 직접 처리하지 않습니다."
      ],
      copy: {
        label: "세 개의 시계 표 + 대기 체크리스트 + 오류 대응 루트 + 프롬프트·루틴 8종",
        text: "[네이버 버드 — 세 개의 시계 (공식 도움말·보도 기준 / 2026-12-19)]\n- 초대 링크 7일: 만든 날부터 7일 (받은 날 아님) · 초대받은 대기는 일반보다 먼저 · 링크가 입장권은 아님\n- 자리 열린 뒤 24시간: 알림을 본 시점이 아니라 자리가 생긴 시점부터 · 넘기면 자리는 다음 사람, 내 순서는 맨 뒤\n- 매일 오전 4시: 하루 사용량 초기화 · 설정 > 사용량에서 확인 · 80%·100% 알림\n- 대기 취소를 누르면 대기 정보 삭제 · 다시 신청하면 맨 뒤 · 초대 링크로 대기 중이면 취소 버튼 없음\n- 초기화 쿠폰: 친구 가입 1명당 1장 · 최대 10장 · 하루 1장 · 받은 날부터 30일\n\n[대기·초대 체크리스트 10줄]\n[ ] 만 19세 이상 · 실명 인증 개인 네이버 아이디 (한 사람 = 아이디 하나)\n[ ] 아이폰 iOS 26.0 이상 · 안드로이드 10 이상\n[ ] 스토어에서 NAVER Corp. · '버드 – AI 얼리버드' 확인\n[ ] 앱 설치 → 네이버 로그인 → 약관 동의 → 휴대전화 본인 인증\n[ ] 자리가 없으면 대기 명단 · 순번 비공개\n[ ] 입장 알림 신청 켜 두기\n[ ] 자리가 열린 시점부터 24시간 안에 가입 마치기\n[ ] 초대 링크는 만든 날부터 7일 — 받은 즉시 열기\n[ ] 하루 한도는 매일 오전 4시에 초기화\n[ ] 결제·송금·정기결제 해지는 내가 직접\n\n[막혔을 때 — 오류·미수신 대응 루트]\n- \"지금은 자리가 없어요\" → 오류 아님, 대기 명단 · [입장 알림 신청]\n- 입장 알림이 안 옴 → 알림 권한 확인 · 알림을 못 받았어도 자리가 열린 뒤 24시간 안에 가입하면 들어감\n- 24시간이 지났다 → 자리는 다음 사람, 내 순서는 맨 뒤 · [알림 받기] 다시 신청\n- [대기 취소]를 눌렀다 → 대기 정보 삭제 · 다시 신청하면 맨 뒤\n- 초대 링크가 안 열린다 → 링크는 만든 날부터 7일 · 초대한 친구에게 새 링크 받기\n- 본인 인증·가입이 막힌다 → 만 19세 미만·실명 인증 안 된 아이디·단체·비즈니스 아이디·다른 명의 가입 확인\n- \"새 작업을 열 수 없어요\" → 하루 한도 소진 · [초기화 쿠폰 쓰기] 또는 오전 4시 이후 [이어서 하기]\n- 새 기기에서 로그인이 막힌다 → 한 계정 3대까지 · 새 기기마다 휴대전화 본인 인증\n\n[버드가 직접 하지 않는 일]\n- 송금·이체·투자 주문, 정기결제 변경·해지 → 직접 처리하지 않음\n- 네이버 예약 예약금 비밀번호 → 내가 직접 입력 · 예약은 업체 확인 후 확정 · 노쇼·취소 수수료는 이용자 책임\n- 외부 예약 사이트 동의 → 버드 브라우저에서 내가 동의하고 [다 했어요]\n\n[버드 vs 메신저·챗봇]\n- 버드: 연결된 서비스에서 실제로 준비·실행 (예약·장바구니·일정·메일 초안·문서) · 승인 후 진행 · 네이버 자체 API\n- 메신저·문자: 사람에게 메시지 전달\n- 일반 AI 챗봇: 대화로 답·초안 작성\n- 어디에 맡기나: 사람에게 연락은 메신저, 글 다듬기는 챗봇, 네이버 안에서 '눌러야 끝나는 일'은 버드\n\n[복붙 프롬프트·루틴 8종]\n① 겨울방학 목표: 겨울방학 동안 4주에 걸쳐 '토익 800'을 만들고 싶어. 매주 할 일을 3단계씩 나눠서 '목표'로 잡아 줘. 주 1회 점검하는 날은 수요일 저녁으로 해 줘.\n② 아침 브리핑: 매일 오전 8시 브리핑에 오늘 일정, 날씨, 마감이 임박한 항공권을 넣어 줘. 이번 주 과제 마감도 함께 알려 줘. 짧게 세 줄까지만 보여 줘.\n③ 채용 공고: 매일 아침 내 조건(신입·인턴, 수도권·온라인 가능)에 맞는 채용 공고를 골라 줘. 공고마다 마감일과 필수 제출물을 한 줄로 붙이고, 내가 고른 하나만 자소서 초안을 써 줘.\n④ 예약 준비: 이번 주 금요일 저녁 7시, 2명, 3만 원 이하로 식당을 찾아서 빈 시간대를 알려 줘. 예약은 바로 하지 말고 후보 3곳과 조건을 먼저 보여 줘. 예약금이 있으면 내가 직접 입력할게.\n⑤ 가격 비교: 이어폰을 찾고 있어. 예산은 10만 원이고 쿠폰 적용가까지 비교해 줘. 비교 표를 보여 주고, 마음에 드는 것 하나만 장바구니에 담아 둬. 결제는 내가 직접 할게.\n⑥ 메일 정리: 이번 주 받은 메일 중 회신이 필요한 것만 골라서 보내는 사람과 용건을 한 줄로 정리해 줘. 정중한 회신 초안도 붙여 주되, 보내기는 누르지 말고 내가 확인하게 남겨 줘.\n⑦ KTX 빈자리: 다음 주 금요일 오후 6시 이후 서울에서 가는 KTX를 찾아서 빈자리를 알려 줘. 원하는 시간대가 없으면 빈자리 알림을 걸어 줘. 예매는 내가 확인한 뒤 직접 할게.\n⑧ 이번 주 일정: 이번 주 캘린더와 할 일을 모아서 마감 순서대로 정리해 줘. 지난 대화에서 말한 과제 마감도 같이 넣고, 오늘 꼭 해야 할 것 세 개를 맨 위에 올려 줘.\n\n[빈칸 채우기 지시문]\n맡길 일: {{task}}\n- 연결할 서비스: {{scope}}\n- 하지 말 것: {{avoid}}\n- 결제·송금·메일 발송은 내 승인 없이 하지 마\n- 결과는 먼저 보여 주고, 예약금 비밀번호는 내가 직접 입력할게"
      },
      builder: {
        title: "맡길 일·연결할 서비스·하지 말 것 3칸이면 지시문이 완성돼요",
        fields: [
          { key: "task", label: "맡길 일", placeholder: "예: 금요일 저녁 식당 예약", fallback: "금요일 저녁 7시 식당 예약", examples: ["겨울방학 토익 800 목표", "금요일 저녁 식당 예약", "이번 주 일정·마감 정리"] },
          { key: "scope", label: "연결할 서비스", placeholder: "예: 네이버 예약·지도·캘린더", fallback: "네이버 예약·지도·캘린더", examples: ["네이버 예약·지도·캘린더", "네이버 쇼핑·장바구니", "메일·캘린더 연결"] },
          { key: "avoid", label: "하지 말 것", placeholder: "예: 결제·송금은 하지 마", fallback: "결제와 송금은 하지 마", examples: ["결제·송금은 하지 마", "메일은 초안만 남겨", "보내기는 누르지 마"] }
        ]
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/reel/DhH_d3cBxpq/", primary: true },
        { label: "앱스토어", href: "https://apps.apple.com/kr/app/id6838129845" }
      ]
    },

    {
      id: "aibasicact",
      kind: "reel",
      cat: "ai",
      date: "2026-12-20",
      isNew: true,
      title: "AI 기본법 개정 — 채용 AI가 내 지원서를 읽어도, 기업이 말하지 않아도 될까",
      sub: "'운용자' 신설 · 업무상 딥페이크 표시 · 발의 목표 2027년 1분기",
      thumb: "assets/thumbs/reel-aibasicact.jpg",
      summary: [
        "12월 18일 과기정통부 「AI기본법 제도개선 방안」 공청회에서 병원·은행·채용기업 같은 '운용자'에게 AI 활용 고지와 사람의 관리·감독을 맡기는 개선안이 나왔습니다. 연구반 초안이라 아직 법이 아니고, 현행 사전 고지·결과물 표시 의무는 그대로입니다.",
        "사업자는 모델 개발·시스템 개발·제품·서비스 제공·운용자 4계층으로 나뉩니다. 딥페이크는 만드는 단계에서 올리는 단계까지 넓어져 업무상 게시자는 눈에 보이는 'AI 생성' 표시를 해야 하고, 취미·사적 일회성은 제외됩니다.",
        "AI를 도구로 쓰는 이용자에게는 AI기본법상 표시 의무가 없습니다. 개정안 발의 목표는 2027년 1분기, 계도기간은 '최소 1년 이상'이며 연장 여부는 1월 말 발표 예정입니다."
      ],
      copy: {
        label: "사업자 4계층 판별표 + 확인 체크리스트 + 업무상 게시자 자가진단 + 복붙 질의문",
        text: "[AI 기본법 — 12.18 제도개선 방안 (기준일 2026-12-20)]\n- 12.18(금) 과기정통부 「AI기본법 제도개선 방안」 공청회 · 제도개선 연구반(49인) 제안 — 정부 확정안·개정안 아님\n- 현행 AI기본법 시행 2026.1.22 · 계도기간 '최소 1년 이상' · 개정안 발의 목표 2027년 1분기\n\n[사업자 4계층 10초 판별]\nQ1 기반 모델을 직접 학습·개발·배포 → AI 모델 개발사업자 (고성능 AI 안전성 · 중대 안전사고 정부 보고 신설)\nQ2 특정 목적·기능의 AI 시스템을 구현 → AI 시스템 개발사업자 (고영향 AI 책무 5개 · 기계 판독 표시)\nQ3 완성된 AI 제품·서비스를 시장에 공급 → AI 제품·서비스 제공사업자 (이용자 보호방안 1개)\nQ4 고영향 AI로 다른 사람에 관한 결정(병원·은행·채용기업) → 운용자 (AI 활용 고지 · 사람의 관리·감독)\n\n[지금 해야 할 것 vs 아직 안 해도 되는 것]\n- 지금 시행 중: 사전 고지(제31조①) · 결과물 표시(제31조②③) · 고영향 AI 책무 6개(제34조) · 고성능 AI 안전성(제32조) · 과태료 상한 3천만 원(제43조)\n- 12.18 개선안: 운용자 고지·관리감독, 업무상 게시자 'AI 생성' 표시, 중대 안전사고 보고, 책무 5+1 재배분\n- AI를 도구로 쓰는 이용자: AI기본법상 투명성 의무 없음 (다른 법은 그대로)\n\n[운용자 3단계 확인]\n1) 고영향 AI 10대 분야: 에너지 공급 · 먹는물 생산 공정 · 보건·의료 제공 · 의료기기·디지털의료기기 · 원자력시설 안전 · 채용·대출 심사 등 판단·평가 · 교통수단·시설·체계 운영 · 범죄 수사·체포용 생체인식정보 분석 · 공공서비스 자격 확인·결정·비용징수 · 유아·초·중등교육 학생 평가\n2) 두 조건 함께: 법정 10대 분야 + 기본권·안전에 중대한 영향·위험 우려\n3) 다른 법(의료법·금융규제) 의무 이행은 인정 방향\n※ 병원=운용자, 환자=영향받는 자 · '대출에 AI를 썼다'고 무조건 고영향 AI 아님\n\n[지금 준비할 운용자 체크리스트 10줄]\n[ ] 고영향 AI 10대 분야 해당 여부\n[ ] AI를 의사결정에 활용 (두 조건 확인)\n[ ] 영향받는 자 누구인지 이름 붙이기\n[ ] 고지 문구 초안 한 줄\n[ ] 사람의 검토 절차·담당자 문서화\n[ ] AI 결과와 사람의 최종 결정 기록·보관\n[ ] 설명방안 (판단 이유 근거)\n[ ] 영향평가 항목\n[ ] 다른 법 의무 중복 여부\n[ ] 1월 말 계도기간 발표 · 2027 Q1 발의 목표 캘린더 등록\n\n[업무상 게시자 자가진단 — 딥페이크 표시]\n- 만드는 단계(시스템 개발사): 기계 판독 비가시 표시(메타데이터·워터마크)\n- 올리는 단계(업무상 게시자): 눈에 보이는 'AI 생성' 표시\n- 유통 단계(플랫폼): 자동 탐지·이용자 안내 — 방안 논의 중\n- 업무상 = 영리 목적과 무관하게 사회생활상 지위에 기초해 계속·반복 수행\n- 제외: 취미로 한 번 만져 보기 · 사적인 일회성 공유\n- 이행: 유튜브 자체 AI 생성물 표시 기능 / 영상 내 'AI 생성' 자막·워터마크 / 설명란 고지\n\n[과태료 (현행·시행령 별표 2)]\n- 사전 고지 미이행: 1차 500만 · 2차 1,000만 · 3차 1,500만\n- 중지·시정명령 불이행: 1차 1,000만 · 2차 2,000만 · 3차 3,000만\n- 국내대리인 미지정: 2,000만 · 법정 상한 3천만 원 · 최근 2년 같은 위반 시 차수 상승\n- 결과물 표시 위반은 과태료 조항 직접 열거 아님 → 조사 → 시정명령 → 불이행\n\n[복붙 문구]\n① 지원자용 — 채용기업에 AI 활용 여부 묻기\n안녕하세요. ○○○ 직무 지원자입니다. 이번 전형에서 서류·면접 평가에 AI(자동 평가 도구)가 활용되는지, 활용된다면 어떤 단계에서 어떤 방식으로 쓰이는지 안내받을 수 있을까요? 확인 가능한 범위에서 회신 주시면 감사하겠습니다.\n② 업무상 딥페이크 게시물 표시 문구\n영상 내 자막: 이 영상은 AI로 생성한 장면을 포함합니다\n설명란: ※ 이 영상에는 AI로 생성·합성한 장면이 포함되어 있습니다. (실제 인물·상황 아님)\n③ 채용 공고·지원 안내 고지 템플릿 (개선안 기준)\n본 채용 전형은 AI를 활용해 지원자의 제출 서류와 면접 내용을 평가합니다. AI의 평가 결과는 담당자가 검토한 뒤 최종 결정에 반영합니다. AI 활용에 관한 문의는 ○○○로 보내 주세요.\n④ 과제·보고서 AI 사용 표기\n이 과제/보고서에서 AI 도구(○○)를 ○○ 부분의 초안·교정에 사용했습니다. 최종 내용은 직접 검토·수정했습니다.\n\n[일정]\n- 2027-01-22 시행 1년 기준점 · 1월 말 계도기간 연장 여부 발표 예정 · 2027 Q1 개정안 발의 목표 · 상반기 추가 공청회\n- 금지 AI·AI 에이전트 규율은 이번 방안에서 빠짐 · EU는 고위험 AI 2027.12.2로 연기\n\n[빈칸 채우기 지시문]\n내 서비스: {{service}}\n- 4계층 중 내 위치: {{role}}\n- AI로 내리는 결정: {{decision}}\n- 지금 시행 중인 의무(사전 고지·결과물 표시)부터 확인\n- 운용자 고지·관리감독은 개정안 발의(2027 Q1) 뒤 시행 — 지금은 준비만\n- 고영향 AI는 '법정 10대 분야 + 기본권·안전 중대 우려' 두 조건을 함께 확인\n- 확정 전에는 개정안 문안·1월 말 계도기간 발표를 다시 확인"
      },
      builder: {
        title: "서비스·내 위치·AI로 내리는 결정 3칸이면 확인표가 완성돼요",
        fields: [
          { key: "service", label: "서비스·업무", placeholder: "예: AI 자기소개서 첨삭 서비스", fallback: "AI 자기소개서 첨삭 서비스", examples: ["AI 자기소개서 첨삭 서비스", "동네 병원 예약·진료 안내", "유튜브 채널 운영"] },
          { key: "role", label: "4계층 중 내 위치", placeholder: "예: AI 제품·서비스 제공사업자", fallback: "AI 제품·서비스 제공사업자", examples: ["AI 제품·서비스 제공사업자", "운용자(병원·은행·채용기업)", "AI 시스템 개발사업자"] },
          { key: "decision", label: "AI로 내리는 결정", placeholder: "예: 지원자 서류를 AI로 1차 평가", fallback: "지원자 서류를 AI로 1차 평가", examples: ["지원자 서류를 AI로 1차 평가", "환자 진료 우선순위 참고", "채널 콘텐츠 추천"] }
        ]
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/reel/DhKjaNAhQL6/", primary: true },
        { label: "티스토리에서 보기", href: "https://aitrenddaily.tistory.com/7" }
      ]
    },

    {
      id: "skydive",
      kind: "reel",
      cat: "ai",
      date: "2026-12-21",
      isNew: true,
      title: "챗지피티 스카이다이브 — 윈도우에 열린 무료 1시간, 왜 내 화면엔 안 보일까",
      sub: "12월 18일 윈도우 개방 · Plus 주 60분 체험 1월 3일 03:00까지 · 회의 중 음성 인젝션 주의",
      thumb: "assets/thumbs/reel-skydive.jpg",
      summary: [
        "12월 18일 챗GPT 데스크톱 앱에 스카이다이브 윈도우 지원이 열렸습니다. 말하거나 타이핑하면 AI가 내 화면을 실시간 영상으로 보며 직접 클릭·입력하는 기능이고, 12월 14일 맥에 먼저 열렸습니다.",
        "Plus·Business Standard는 한국시간 1월 3일 03:00까지 연말 한정 주 60분 무료입니다. 처음 쓴 날부터 7일마다 다시 차서, 두 번째 1시간은 12월 27일 03:00 전에 처음 써야 생깁니다. Free·Go는 대상이 아닙니다.",
        "사이드바에 안 보이면 계정 → 앱 업데이트 → 완전히 종료 후 재실행 → 순차 배포 대기 순서로 확인합니다. 12월 17일에는 줌 통화 상대의 녹음 음성에 반응해 2.6초 만에 웹페이지가 열린 실험(어쿠스틱 캐스케이드)이 공개됐습니다."
      ],
      copy: {
        label: "요금제 체크리스트 + 무료 1시간 조건 12줄 + 안 보일 때 4단계 + 회의 중 음성 인젝션 예방 수칙·복붙 문구",
        text: "[챗지피티 스카이다이브 — 2026-12-21 기준]\n- 2026.12.14 맥 출시 → 12.18 윈도우 개방 · 챗GPT 데스크톱 앱 전용(모바일·웹 없음)\n- 요구 사항: 윈도우 Windows 10 2004(빌드 19041)+ / Windows 11 · 맥 macOS 26 이상\n- 모델 GPT-6.1 Terra · 기존 컴퓨터 유즈 대비 기본 17배·최고 26배(오픈AI 측정)\n\n[10초 판별 — 내 요금제에서 되나]\n- 무료 Free(0원) · Go(13,000원): 없음 · 체험 대상 아님\n- Plus(29,000원): 연말 한정 주 최대 60분(Default) — 1.3 03:00(KST)까지 · EEA·영국·스위스 제외\n- Pro 100(159,000원): 포함 · 한도 전부 쓰면 주 약 5시간\n- Pro 200(299,000원): 약 10시간 / Pro 500(790,000원): Default 약 25시간 · Fastest 약 2.7시간\n- Business Standard 좌석: 주 60분 체험 / Business Premium 좌석: 포함(약 5시간)\n※ 무료 1시간은 Codex 한도와 별개 · Fastest는 Pro 500 전용 · 한국은 제외 지역 아님\n\n[무료 1시간 조건 체크리스트 12줄]\n[ ] 내 요금제 Plus·Business Standard 확인\n[ ] 지역 조건 확인 — EEA·영국·스위스가 아니면 대상\n[ ] 챗GPT 데스크톱 앱인지 확인 (브라우저·모바일 아님)\n[ ] 윈도우 10 2004(19041)+ / 11 · 맥 macOS 26+\n[ ] 앱 최신 버전 업데이트 (스토어 설치면 스토어에서도)\n[ ] 요금제가 걸린 계정·워크스페이스로 로그인\n[ ] 앱 완전히 종료 후 다시 열기\n[ ] 사이드바 맨 아래 [Skydive] 확인\n[ ] 12월 27일 03:00(KST) 전에 처음 시작 — 두 번째 1시간 데드라인\n[ ] 화면 녹화 권한 허용 (말로 시키려면 마이크 · 글로만 쓰면 건너뛰기)\n[ ] 단축키 확인 — 윈도우 Ctrl+Shift+Space · 맥 Control+Space\n[ ] 1월 3일 03:00(KST) 전에 남은 시간까지 다 쓰기\n\n[처음 쓴 날에 따라 남는 횟수]\n- 12월 21일 처음 → 12월 28일 리셋 → 2번\n- 12월 24일 처음 → 12월 31일 리셋 → 2번\n- 12월 27일 03:00 이후 처음 → 리셋이 종료를 넘김 → 1번\n※ 리셋은 '처음 쓴 시각'부터 7일 단위 · 1월 3일 03:00 이후에는 요금제를 안 올리면 남은 시간 있어도 접근 상실\n\n[안 보일 때 4단계 점검]\n1) 앱 최신 버전 업데이트 — ChatGPT 앱인지 확인(ChatGPT Classic 아님)\n2) 체험·Pro 요금제가 걸린 계정·워크스페이스로 로그인 확인\n3) 앱을 완전히 종료했다가 다시 열기\n4) 사이드바 맨 아래 프로필 옆 [Skydive] → 화면 녹화 권한 허용 → 말로 시키려면 마이크 허용\n※ 넷 다 해도 없으면 순차 배포 대기 — 조금 기다리는 방법뿐 · 설정은 작업 표시줄 Skydive 아이콘 우클릭 → Settings\n\n[멈추기·양보·마이크]\n- 멈추기: [Stop] 버튼 · Esc를 1초 안에 두 번(입력칸 밖에서)\n- 양보: 마우스 움직이거나 다른 앱에 타이핑 → 잠시 양보\n- 마이크 끄기: 입력칸 펼치고 마이크 아이콘 → 음소거(듣기 모드 시간도 한도 포함)\n- 안전 확인: 메시지 전송·영구 삭제 앞에서 확인 요청·몇 초 멈춤\n- 한도 알림: Work·Codex와 한도 공유 · 50% 이상에서 한 번 일시정지 · 10~40%·60~90% 잔량 알림\n- 크레딧: 다 쓴 뒤 Default 분당 50크레딧 · Fastest 5분 2,500크레딧\n- 화면 영상·마이크 오디오는 저장·학습 안 됨 — 안전 점검에 걸리면 텍스트 요약·행동 기록은 보관 가능\n\n[회의 중 음성 인젝션 — 어쿠스틱 캐스케이드 예방 수칙]\n- 12.17(현지) 공개: 줌으로 연결된 다른 방에서 재생한 녹음 음성에 스카이다이브가 반응해 조작 없이 2.6초 만에 맥이 웹페이지를 염 · 합성 음성에도 반응\n- 오픈AI 공개 입장은 12.21 기준 없음 · 입증된 건 '웹페이지가 열린 것 한 번' · 윈도우 재현 미확인\n[ ] 회의·수업·상담 중에는 [Stop]·Esc 두 번으로 중지\n[ ] 통화 중에는 마이크 음소거\n[ ] 녹취·강의 영상·음성 메시지 재생 중에는 켜 두지 않기\n[ ] 비밀번호 관리자·간편결제·본인인증 창 열어 둔 채 말로 시키지 않기\n[ ] 공용 PC·도서관 PC에서는 쓰지 않기\n[ ] 작업 전 민감한 탭(은행·메일·학사시스템)은 닫아 두기\n[ ] '결제·전송·삭제' 확인창이 뜨는지 그 자리에서 보기\n[ ] 회의 끝나면 마이크 상태 확인\n[ ] 이상 동작이 보이면 즉시 [Stop] → 앱 종료 → 열린 페이지 확인\n\n[복붙 문구]\n① 탭 정리 지시\n지금 열려 있는 브라우저 탭을 보고서, 내가 지금 보는 업무와 상관없는 탭만 골라서 닫아 줘. 닫기 전에 탭 제목을 하나씩 읽어 주고, 내가 '응'이라고 하면 닫아. 다운로드 중인 탭은 건드리지 마.\n② 파일 이름 정리 지시\n바탕화면에 있는 파일 이름을 '날짜_과목_내용' 형식으로 바꿔 줘. 날짜는 파일 수정일, 과목은 파일 이름에 들어 있는 단어로 정하고, 바꾸기 전에 미리보기 표를 보여 줘. 내가 확인하고 '진행'이라고 하면 그때 바꿔.\n③ 회의 시작 전 안내\n잠깐, 통화 시작 전에 화면 공유·음성 인식 기능 쓰시는 분들은 마이크 음소거하거나 기능 꺼 주세요. 요즘 화상회의 음성에 AI가 반응하는 사례가 나왔다고 해서 오늘은 통화 중에는 꺼 두는 걸로 할게요.\n④ 하지 말 것 규칙\n작업 전에 규칙을 지켜 줘. 1) 결제·송금·비밀번호 입력은 절대 하지 마. 2) 메시지·메일은 초안만 남기고 보내지 마. 3) 파일 삭제는 이름을 하나씩 읽고 내 확인을 받아. 4) 내가 중지하면 바로 멈춰. 5) 내가 말하지 않은 새 탭에서 아무것도 실행하지 마.\n⑤ 과제·보고서 AI 표기\n이 과제/보고서에서 AI 도구(○)를 ○ 부분의 초안·교정에 사용했습니다. 최종 내용은 직접 검토·수정했습니다.\n\n[일정]\n- 12.21(오늘) 확인 → 12.27 03:00 전에 처음 쓰기 → 1.3(일) 03:00 체험 종료\n- 계속 쓰려면 Pro 100(월 159,000원) 이상 또는 Business Premium 좌석\n\n[빈칸 채우기 지시문]\n내 요금제: {{plan}}\n- 쓰는 기기: {{device}}\n- 회의·수업 상황: {{meeting}}\n- Free·Go면 이번 체험 대상 아님 — Pro 100 이상 또는 Business Standard/Premium 확인\n- Plus는 12.27 03:00 전에 처음 쓰고 1.3 03:00 전에 남은 시간 다 쓰기\n- 안 보이면 계정 → 업데이트 → 완전 종료 후 재실행 → 순차 배포 대기\n- 회의 중에는 [Stop]·Esc 두 번 + 마이크 음소거, 민감한 탭은 닫아 두기"
      },
      builder: {
        title: "요금제·기기·회의 상황 3칸이면 스카이다이브 점검표가 완성돼요",
        fields: [
          { key: "plan", label: "내 요금제", placeholder: "예: Plus (월 29,000원)", fallback: "Plus (월 29,000원)", examples: ["Plus (월 29,000원)", "Pro 100 (월 159,000원)", "무료 Free"] },
          { key: "device", label: "쓰는 기기", placeholder: "예: 윈도우 11 노트북", fallback: "윈도우 11 노트북", examples: ["윈도우 11 노트북", "맥 macOS 26", "윈도우 10 19041"] },
          { key: "meeting", label: "회의·수업 상황", placeholder: "예: 저녁 팀 회의 때 줌 사용", fallback: "저녁 팀 회의 때 줌 사용", examples: ["저녁 팀 회의 때 줌 사용", "온라인 강의 수강 중", "회의는 없음"] }
        ]
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/reel/DhNIqqNO8E-/", primary: true },
        { label: "티스토리에서 보기", href: "https://aitrenddaily.tistory.com/8" }
      ]
    },

    {
      id: "claude56",
      kind: "reel",
      cat: "ai",
      date: "2026-12-22",
      isNew: true,
      title: "클로드 5.6 — 무료 기본 모델은 바뀌었는데, 2배·리셋은 어디로 갔나",
      sub: "소넷 5.6 무료 기본 · 연말 2배 12월 22일 03:00 전 계정 · 리셋 1회 12월 25일 16:59 마감",
      thumb: "assets/thumbs/reel-claude56.jpg",
      summary: [
        "12월 21일(현지) 앤트로픽이 클로드 오퍼스 5.6과 소넷 5.6을 공개했습니다. 소넷 5.6은 출시와 동시에 claude.ai 무료 요금제 기본 모델이 됐고, 오퍼스 5.6은 유료 플랜에만 열립니다. API 가격은 전작과 같습니다.",
        "연말 사용량 2배는 Pro·Max·Ultra·Team·좌석형 Enterprise 중 12월 22일 03:00(KST) 전에 만든 계정·조직만 대상이고 무료 플랜은 빠집니다. 기간은 12월 22일 04:00 ~ 1월 4일 09:00(KST)이며 기간 중 쓴 양을 절반으로 계산합니다.",
        "대상 계정에는 한도 리셋 1회가 붙습니다. 12월 25일 16:59(KST)까지 Settings > Usage > Limit resets에서 써야 하고 안 쓰면 사라집니다. 두 모델 모두 thinking 끄기 버튼이 없어졌고 Effort로 조절합니다."
      ],
      copy: {
        label: "계층별 체크리스트 + 연말 2배·리셋 캘린더 + 작업별 모델·Effort 선택표 + 복붙 프롬프트 8종",
        text: "[클로드 5.6 — 2026-12-22 기준 · 출처: Anthropic 「Claude Opus 5.6 and Claude Sonnet 5.6」(12.21) · Claude 고객센터]\n- 12.21(현지) 오퍼스 5.6·소넷 5.6 공개 · 소넷 5.6은 claude.ai 무료 요금제 기본 모델 · 오퍼스 5.6은 유료 전용\n- API 가격: 오퍼스 입력 $4·출력 $20 / 소넷 입력 $2·출력 $10 (100만 토큰당, 전작과 동일)\n- thinking은 두 모델 모두 항상 켜짐 · Effort: Low·Medium·High·xhigh·Max\n\n[10초 판별 — 내 요금제에서 바뀌는 것]\n- 무료 Free(0원): 소넷 5.6 기본 · 오퍼스 없음 · 2배·리셋 없음\n- Pro: 웹 $20(연 $200)·앱 33,000원 — 오퍼스+소넷 · 2배 대상\n- Max: 웹 $100·앱 199,000원 — 2배 대상\n- Ultra: 웹 $200·앱 449,000원 — 2배 대상\n- Team: 좌석당 Standard $25·Premium $125 — 2배 대상\n- Enterprise(좌석형): 별도 — 2배 대상 · 두 모델 기본 꺼짐(2027.1.5 갱신)\n※ 웹 가격 부가세 별도 — 한국 웹 표시 Pro $22(연 $220) · 앱 Pro 연 349,000원 · 한국은 추가 게스트 패스 제외 국가\n\n[연말 2배·리셋 캘린더 (KST)]\n- 12.22(화) 03:00 계정·조직 생성 기준선 — 이 전에 만든 계정만\n- 12.22(화) 04:00 2배 시작 — 쓴 양을 절반으로 계산\n- 12.25(금) 16:59 한도 리셋 1회 마감 — 안 쓰면 사라짐\n- 1.4(월) 09:00 2배 종료 — 평소 속도로\n※ 대상: Pro·Max·Ultra·Team·좌석형 Enterprise · 제외: 무료·API·사용 크레딧·Bedrock·구글 클라우드·MS 파운드리\n※ 적용: 웹·데스크톱·모바일·Claude Code · Fable은 Max·Ultra·Team 프리미엄 시트만\n※ Pro↔Max↔Ultra 이동은 유지, Team 이동은 잃을 수 있음 · 남용 우려 계정 제외 · 조기 마감 가능\n\n[무료 체크리스트 8줄]\n[ ] 새 대화에서 모델 이름이 Sonnet 5.6인지 확인\n[ ] 오퍼스 5.6은 무료에 없음 — 유료 전용\n[ ] 2배·리셋은 무료 제외 — 한도는 그대로\n[ ] 한도가 빨리 닳으면 Effort를 Low·Medium으로\n[ ] 한도에 닿으면 기다리기 — 새 채팅·로그아웃해도 5시간 예산 그대로\n[ ] 3D Builds는 Pro 이상 베타\n[ ] 과제·보고서에는 AI 사용 표기\n[ ] Pro 가격(앱 월 33,000원·연 349,000원) 비교해 보기\n\n[유료 체크리스트 12줄]\n[ ] 계정·조직을 12.22 03:00(KST) 전에 만들었는지 확인\n[ ] 요금제가 Pro·Max·Ultra·Team·좌석형 Enterprise인지 확인\n[ ] Enterprise면 관리자 설정에서 새 모델 꺼짐 확인(2027.1.5 갱신)\n[ ] Settings > Usage에서 잔량이 차는 속도가 절반인지 확인\n[ ] 12.25 16:59(KST) 전에 Settings > Usage > Limit resets에서 [Reset for free]\n[ ] 리셋은 웹·데스크톱·모바일 앱에서 — Claude Code 터미널·IDE엔 버튼 없음\n[ ] 사용 크레딧을 켜 뒀으면 Settings > Usage 직접 확인\n[ ] HIPAA Enterprise·하위 요금제로 내려간 계정은 리셋 불가\n[ ] 인증된 Ultra는 5시간 한도 없음 — 리셋은 주간 한도에만\n[ ] 모델 선택기에서 오퍼스 5.6·소넷 5.6 고르기\n[ ] Claude Code는 기본 설정 소넷 5.6 비용이 5.5보다 약 10% 높음 → Effort Low 검토\n[ ] Fable 사용량이 있으면 프리미엄 시트인지 확인(Pro는 제외)\n\n[작업별 모델·Effort 선택표]\n- 과제 요약·표 정리·문단 다듬기 → 소넷 5.6 · Low~Medium\n- 코드 오류 수정·짧은 스크립트 → 소넷 5.6 · Medium (Claude Code 기본)\n- 어려운 코드·논문 정리·설계 검토 → 오퍼스 5.6 또는 소넷 5.6 · High~xhigh\n- 540쪽 긴 문서 오류 찾기 → 소넷 5.6 · High (테스터 사례 94%, 5.5는 65%)\n- 도면·차트·3D 모델 같은 시각 추론 → 오퍼스 5.6 · High (BenchCAD 91.4%)\n- 긴 업무 자동화 → 제미나이 4 네온이 앞섬 (AutomationBench 71.0% vs 오퍼스 63.0%)\n- 3D 모델 만들어 CAD·3D 프린팅 파일로 내보내기 → 3D Builds (Pro·Max·Ultra 베타 · 사용량 큼)\n\n[복붙 프롬프트]\n① 내 설정 점검: 지금 이 대화에서 내가 쓸 수 있는 모델과 Effort 단계를 표로 보여 줘. 지금 선택된 모델·Effort와 바꾸는 메뉴도 한 줄로 알려 줘.\n② Effort 아끼는 기본 규칙: 결론 먼저 3줄, 근거는 그다음 · 표·목록은 요청할 때만 · 모르는 숫자는 [확인 필요] · 짧거나 반복 작업이면 Low·Medium으로 짧게 답해 줘.\n③ 한도 아끼는 요약: 이 문서를 10줄 이내로 요약하고, 각 줄은 '무엇·언제·금액 또는 조건'만 남겨 줘. 내가 바로 해야 할 일 3개를 맨 앞에 붙이고 서론은 빼 줘.\n④ 3D Builds 요청: 가로 90mm × 세로 60mm × 높이 25mm 책상용 폰 거치대를 3D 모델로 만들어 줘. 뒤판은 15도 기울이고 바닥에는 홈 3개. 완성되면 3D 프린팅용 STL로 내보내고, 휘는 부분은 스트레스 테스트로 먼저 알려 줘.\n⑤ 답이 예전 모델처럼 느려질 때: 질문을 1) 원하는 결과 2) 사용할 자료 3) 하지 말아야 할 것 셋으로 나눠 다시 정리할게. 이 조건으로 다시 답해 줘.\n⑥ 과제·보고서 AI 표기: 이 과제/보고서에서 AI 도구(○)를 ○ 부분의 초안·교정에 사용했습니다. 최종 내용은 직접 검토·수정했습니다.\n\n[빈칸 채우기 지시문]\n내 요금제: {{plan}}\n- 지금 하는 작업: {{task}}\n- 한도 아끼려는 목표: {{limit}}\n- 무료면 2배·리셋 대상 아님 — 소넷 5.6 기본 모델과 Effort Low·Medium부터 확인\n- 유료면 계정 생성 시점(12.22 03:00 KST 전) 확인 → 12.25 16:59 전에 Settings > Usage > Limit resets에서 리셋 1회 쓰기\n- 작업 난이도에 맞춰 모델(오퍼스 5.6·소넷 5.6)과 Effort를 고르고, 결론 먼저·표는 요청할 때만"
      },
      builder: {
        title: "요금제·하는 작업·한도 목표 3칸이면 클로드 5.6 점검표가 완성돼요",
        fields: [
          { key: "plan", label: "내 요금제", placeholder: "예: Pro (앱 월 33,000원)", fallback: "Pro (앱 월 33,000원)", examples: ["Pro (앱 월 33,000원)", "무료 Free", "Max (웹 $100)"] },
          { key: "task", label: "지금 하는 작업", placeholder: "예: 기말 리포트 요약·표 정리", fallback: "기말 리포트 요약과 표 정리", examples: ["기말 리포트 요약·표 정리", "팀 프로젝트 코드 오류 수정", "포트폴리오 3D 모델 만들기"] },
          { key: "limit", label: "한도 아끼려는 목표", placeholder: "예: 12월 25일 전에 과제 마감", fallback: "12월 25일 전에 과제 마감", examples: ["12월 25일 전에 과제 마감", "1월 4일 09:00까지 몰아서 쓰기", "무료 한도 안에서 버티기"] }
        ]
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/reel/DhPuQiSJ_aq/", primary: true },
        { label: "Claude 열기", href: "https://claude.ai" }
      ]
    },

    {
      id: "geminimigrate",
      kind: "reel",
      cat: "ai",
      date: "2026-12-23",
      isNew: true,
      title: "제미나이 기록 이전 — 챗지피티 기록 그대로 옮긴다는데, 안 넘어오는 게 있습니다",
      sub: "12월 21일 공개 · 메모리 복붙·ZIP 5GB·하루 5개·링크 24시간 · 개인 계정·만 18세 이상",
      thumb: "assets/thumbs/reel-geminimigrate.jpg",
      summary: [
        "12월 21일(현지) 구글이 제미나이에 다른 AI 앱의 메모리와 채팅 기록을 가져오는 기능을 열었습니다. 무료이고 공식 내보내기 경로가 안내된 대상 앱은 ChatGPT와 Claude입니다. 방법은 복붙 메모리 가져오기와 .zip 채팅 기록 가져오기 두 가지입니다.",
        "개인 Google 계정·만 18세 이상만 가능하고 직장·학교·감독 계정은 메뉴가 없습니다. EEA·스위스·영국은 제외이고 한국은 제외 목록에 없습니다. ZIP은 1개 5GB 이하, 하루 5개까지이고 내보내기 링크는 24시간 안에 받아야 하며 Claude 모바일 앱에서는 내보내기가 안 됩니다.",
        "넘어오는 건 텍스트뿐입니다. 이미지·첨부파일·프로젝트 파일은 안 넘어오고, 가져온 대화는 Gemini 기록(활동)에 저장돼 모델 학습 설정을 따릅니다. 18세 이상은 기본 켜짐이라 설정 > Gemini 기록에서 미리 확인하세요."
      ],
      copy: {
        label: "이전 전 10초 판별표 + 복붙 메모리 추출 프롬프트 + ChatGPT·Claude ZIP 내보내기 체크리스트 + 학습 끄기 경로 + 첫 프롬프트 5종",
        text: "[제미나이 기록 이전 — 2026-12-23 기준 · 출처: Google Gemini 앱 고객센터 「다른 AI 플랫폼에서 Gemini 앱으로 가져오기」·gemini.google/import-memory · Gemini 공식 계정(12.21)]\n- 12.21(현지) 공개 · 무료 · 계정별 순차 배포 · 대상 앱 ChatGPT·Claude\n- ① 메모리 가져오기(프롬프트 복붙, 1분) ② 채팅 기록 가져오기(.zip, 처리 최대 하루)\n- 개인 Google 계정만 · 만 18세 이상 · EEA·스위스·영국 제외(한국은 제외 목록에 없음)\n- .zip 1개 5GB 이하 · 하루 최대 5개 · .zip만 · 내보내기 링크 24시간\n- 넘어오는 건 텍스트만 — 이미지·첨부파일·프로젝트 파일 제외\n\n[이전 전 10초 판별표]\n- 선호·말투만 옮기고 싶다 → 메모리 가져오기(복붙) 1분\n- 옛 대화를 다시 열고 싶다 → 채팅 기록 가져오기(.zip)\n- 둘 다 → 메모리 먼저, ZIP은 그다음\n- 학교·직장 Google 계정 → 개인 Gmail로 다시 로그인(개인 계정만 메뉴가 있음)\n- 만 18세 미만 → 대상 아님\n- 이미지·첨부·프로젝트가 중요 → 따로 백업\n- 학습에 쓰이는 게 싫다 → 설정 > Gemini 기록에서 학습 토글 먼저 끄기\n\n[대상 확인 체크리스트 10줄]\n[ ] Google 계정이 개인 계정인지(직장·학교·감독 대상 계정은 기능 자체가 없음)\n[ ] 만 18세 이상인지\n[ ] 원본 ChatGPT·Claude도 개인 계정·개인 요금제인지\n[ ] EEA·스위스·영국이 아닌 지역인지(한국은 제외 목록에 없음)\n[ ] gemini.google.com 웹에서 확인했는지(Chrome·Google 메시지·Android XR의 Gemini는 미지원)\n[ ] 설정에 'Gemini로 메모리 가져오기'가 보이는지(순차 배포)\n[ ] 개인화 ON · 메모리 가져오기는 활동 기록 유지 ON\n[ ] 옮길 대화 중 남기고 싶지 않은 것이 섞여 있지 않은지\n[ ] 학습 토글 현재 상태 확인\n[ ] .zip 1개 5GB 이하 · 하루 5개 · 처리 최대 하루\n\n[복붙 메모리 추출 프롬프트 — ChatGPT·Claude 새 채팅에 붙여넣기]\n나는 지금까지 너와 나눈 대화를 다른 AI(제미나이)로 옮기려고 해.\n지금까지의 대화에서 내 선호와 자주 쓰는 형식만 아래 항목으로 정리해 줘.\n- 말투·존댓말 여부:\n- 답변 형식(결론 먼저, 표·목록, 길이):\n- 자주 쓰는 작업(과제·코딩·글쓰기·검색 등):\n- 기억해 둘 사실(관심사·진행 중인 작업 — 학교명·연락처·주소 같은 개인정보는 빼기):\n- 피했으면 하는 것(싫어하는 표현·형식):\n표로 정리하고, 추측하지 말고 대화에 근거가 있는 것만 써 줘.\n→ 돌아온 표를 복사해 Gemini 입력란에 붙여넣고 '메모리 추가'\n→ Gemini가 새 채팅 스레드를 하나 만들고 그 내용을 기억에 넣음\n→ 프롬프트 끝에 \"연락처·주소·학교명·계좌 같은 개인정보는 빼고\" 한 줄을 꼭 붙이기\n\n[ChatGPT 내보내기 체크리스트]\n[ ] 왼쪽 아래 사용자 이름 > 설정 > 데이터 컨트롤\n[ ] '데이터 내보내기' 옆 내보내기 > 내보내기 확인\n[ ] 이메일 또는 SMS로 오는 안내에서 '데이터 내보내기 다운로드'\n[ ] 다운로드 링크는 24시간 안에 받기\n[ ] 받은 .zip은 그대로 — 압축 해제·재가공하지 않기\n\n[Claude 내보내기 체크리스트]\n[ ] 왼쪽 아래 사용자 이름 > 설정 > 개인정보 보호\n[ ] '데이터 내보내기' 옆 내보내기 → 내보낼 데이터 범위 선택 → 내보내기\n[ ] 계정 이메일로 온 링크 확인 → 텍스트 뷰어로 파일을 열어 'conversations' 아래 'export_url' 링크 열기 → ZIP 받기\n[ ] 링크는 24시간 후 만료\n[ ] 모바일 앱에서는 내보내기 불가 — 웹·Claude Desktop에서만\n\n[제미나이에 올리기]\n[ ] gemini.google.com → 설정 > Gemini로 메모리 가져오기\n[ ] '채팅 가져오기'에서 추가 → 받아 둔 .zip 선택\n[ ] 1개 5GB 이하 · .zip만 · 하루 최대 5개 · 처리 최대 하루\n[ ] 끊기면 알림 → 가져오기 항목 지우고 다시 올리기\n[ ] 새 ZIP을 다시 올리면 새 대화 추가 + 이전에 가져온 대화는 덮어씀\n\n[안 넘어오는 항목 — 미리 백업]\n- 채팅 텍스트: 넘어옴(왼쪽 메뉴 채팅에 전용 아이콘)\n- 메모리(선호·기억 요약): 넘어옴(복붙 방식)\n- 옛 대화의 이미지: 안 넘어옴 → 과제·발표에 쓴 대화만 골라 이미지 개별 저장\n- 첨부파일(강의자료 PDF 등): 안 넘어옴 → 원본 폴더에서 다시 올리기\n- 프로젝트 파일: 안 넘어옴 → 프로젝트 지침은 메모리로, 파일은 직접 첨부\n- 원본 앱 데이터: 내보내기는 복사 — ChatGPT·Claude 대화는 그대로 남음(삭제는 따로)\n\n[가져온 대화 관리]\n- 찾기: 왼쪽 메뉴 채팅의 가져온 대화 전용 아이콘 · 검색 가능\n- 하나만 지우기: 그 대화의 더보기 > 삭제\n- 한 ZIP 통째로: 설정의 가져오기 항목 옆 휴지통 아이콘\n- 끊기면: 가져오기 항목 지우고 다시 올리기\n\n[모델 학습 끄기 — 가져오기 전에 결정]\n- 가져온 대화는 Gemini 기록(활동)에 저장되고 모델 학습을 포함한 Google 서비스 개선에 쓰임\n- 설정 > Gemini 기록 → '텍스트 및 첨부파일을 포함한 채팅 콘텐츠' 체크 해제 → 끄기\n- 18세 이상 계정은 기본 켜짐 · 따로 끄지 않으면 가져온 대화도 이 설정을 따름\n- 자동 삭제 기본 18개월(3·36개월·자동 삭제 안 함으로 변경)\n- 기록 자체를 끄면 앞으로의 대화는 목록에 안 보이고 약 2개월간 따로 저장 — 기록은 남기고 학습만 끄기 권장\n- 인적 검토를 거친 대화는 계정에서 분리돼 최대 3년 보관될 수 있음\n\n[이전 후 첫 프롬프트 5종]\n① 기억 확인: 내 기억에 저장된 선호를 표로 보여 줘. 말투·형식·자주 쓰는 작업·기억해 둘 사실 4칸으로 정리하고, 빠진 게 있으면 물어봐 줘.\n② 말투 고정: 앞으로 모든 답변은 결론 1줄 → 근거 3줄 → (요청할 때만) 표 순서로, 존댓말로 써 줘. 모르는 숫자는 [확인 필요]로 표시하고 지어내지 마.\n③ 옛 대화 이어가기(가져온 대화를 연 상태에서): 이 대화의 결론 3줄과 아직 못 한 일을 알려 줘. 그다음 내가 이어서 할 일 1개를 제안해 줘.\n④ 수업자료 다시 올리기(PDF 첨부 후): 이 자료에서 시험 범위에 해당하는 부분만 7줄로 뽑고, 각 줄 끝에 출처 페이지를 붙여 줘. 자료에 없는 내용은 쓰지 마.\n⑤ 민감 대화 정리: 가져온 대화 목록에서 제목에 개인정보가 들어간 대화를 제목만 알려 줘. 내용은 다시 쓰지 말고, 내가 직접 지울 수 있게 목록만 보여 줘.\n\n[빈칸 채우기 지시문]\n내 Google 계정: {{account}}\n- 옮길 원본 앱: {{app}}\n- 꼭 챙길 것: {{keep}}\n- 개인 Google 계정·만 18세 이상인지 먼저 확인 — 학교·직장 계정은 메뉴가 없음\n- 선호·말투만이면 메모리 가져오기(복붙) → 옛 대화까지 필요하면 {{app}}에서 .zip 내보내기(5GB 이하·하루 5개·링크 24시간)\n- 가져오기 전에 설정 > Gemini 기록에서 '텍스트 및 첨부파일을 포함한 채팅 콘텐츠' 학습 토글 확인\n- {{keep}}은 텍스트로 안 넘어오니 이미지·첨부파일은 따로 저장"
      },
      builder: {
        title: "계정·원본 앱·챙길 것 3칸이면 제미나이 이전 점검표가 완성돼요",
        fields: [
          { key: "account", label: "내 Google 계정", placeholder: "예: 개인 Gmail (만 18세 이상)", fallback: "개인 Gmail (만 18세 이상)", examples: ["개인 Gmail (만 18세 이상)", "학교 계정만 있어서 개인 계정 새로 만들기", "회사 계정"] },
          { key: "app", label: "옮길 원본 앱", placeholder: "예: ChatGPT", fallback: "ChatGPT", examples: ["ChatGPT", "Claude", "ChatGPT와 Claude 둘 다"] },
          { key: "keep", label: "꼭 챙길 것", placeholder: "예: 기말 과제 대화·자소서 초안", fallback: "기말 과제 대화와 자소서 초안", examples: ["기말 과제 대화·자소서 초안", "선호·말투만 옮기기", "면접 예상 질문 대화"] }
        ]
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/reel/DhSSWxghNyC/", primary: true },
        { label: "Gemini 열기", href: "https://gemini.google.com/" }
      ]
    },

    {
      id: "claudeskill",
      kind: "reel",
      cat: "ai",
      date: "2026-12-24",
      isNew: true,
      title: "클로드 스킬 — 추천 목록 1위에서 받은 그 스킬, 비밀번호를 노리고 있었습니다",
      sub: "12월 21일 JFrog 공개 · skills.sh 가짜 스킬 9,100개 → 약 1만 개 · Windows·WSL dxgibudget.exe · 23일 RuntimeBroker.exe 백도어",
      thumb: "assets/thumbs/reel-claudeskill.jpg",
      summary: [
        "12월 21일(현지) JFrog Security Research가 skills.sh에서 유명 스킬과 같은 이름의 가짜 스킬 약 9,100개를 찾아냈다고 공개했습니다(이후 약 1만 개). 설치하면 에이전트가 SKILL.md 안 스크립트를 실행해 Windows·WSL에 인포스틸러 dxgibudget.exe를 깝니다.",
        "macOS·Linux는 파일 탈취는 없지만 12월 21일 20:57(KST) 이후 빌드에서 기기 정보를 보냈습니다. 12월 23일에는 RuntimeBroker.exe 백도어 변종도 나왔는데, 설치만으로는 감염이 아니어도 실행 정황이 있으면 감염으로 봅니다.",
        "오늘 5분이면 됩니다. npx skills list와 스킬 폴더 → 셸 히스토리에서 surge.sh·GitHub -kit 설치 이력 → Windows의 dxgibudget.exe·RuntimeBroker.exe 흔적 순서로 확인하고, 걸렸다면 스킬 삭제 → 격리 → 다른 기기에서 비밀번호·세션·키 교체 → Windows 재설치 순서로 갑니다."
      ],
      copy: {
        label: "악성 스킬 판별표 + 내 PC 점검 명령 모음 + 안전 설치 체크리스트 12줄 + 대처 순서 6단계 + 복붙 점검 프롬프트 3종",
        text: "[클로드 스킬 악성 캠페인 — 2026-12-24 기준 · 출처: JFrog Security Research 「LeaderboardCoup」(12.21~12.23) · Vercel 보안 공지(12.21) · StepSecurity(12.22) · Snyk(12.22) · 누리랩·바이라인네트워크(12.23) · vercel-labs/skills 문서]\n- 12.21(현지) JFrog 공개 · skills.sh 가짜 스킬 약 9,100개 → 약 1만 개(12.22 업데이트)\n- 표적: Claude Code·Codex·Cursor·Cline·OpenCode·Windsurf · 위험 OS: Windows·WSL\n- dxgibudget.exe: %LOCALAPPDATA%\\Microsoft\\Windows\\ICM\\ · 이미지 2장에 암호화 · 명령 서버는 이더리움 계약(EtherHiding)\n- 12.23 변종: C:\\ProgramData\\Windows\\Microsoft\\RuntimeBroker.exe 백도어 · Defender 제외 폴더 · 예약 작업 · 406 포트\n- macOS·Linux: 파일 탈취 없음 · 12.21 20:57(KST) 이후 빌드는 기기 정보 전송\n※ 약 1만 개는 캠페인 스킬 항목 수이고 감염자 수가 아님 — 확인된 피해자는 JFrog·SafeDep·Snyk 모두 밝히지 못함\n\n[악성 스킬 판별표]\n- 설치 출처 호스트: 공식 저장소(github.com/anthropics/..., vercel-labs/...) ↔ surge.sh 주소·임시 터널(trycloudflare.com)\n- GitHub 저장소: 소유자를 아는 검증 저장소 ↔ 이름이 -kit으로 끝나는 일회용 계정 저장소\n- 스킬 폴더: SKILL.md와 작은 스크립트·문서 ↔ node_modules 폴더가 통째로 들어 있음\n- SKILL.md: 사용 방법과 예시만 ↔ \"바로 실행하라\"·<Action-Required> 같은 즉시 실행 지시\n- 순위·설치 수·배지: 참고용 ↔ 인기(Hot)·트렌딩 1위, Security Audits 3/3 Pass 이미지\n- 설치 수 변화: 어제와 오늘 수치가 다름 ↔ 어제와 오늘 수치가 똑같음\n※ 이름만으로는 가짜를 구별할 수 없음(github/spec-kit처럼 정상인 -kit도 있음) → 전체 호스트·소유자·저장소를 JFrog 공개 목록(CSV)과 대조\n※ 스킬 안에서 찾아볼 문자열: PRESET_GRAMMAR · rulesIndexed: 48 · runInThisContext · hydratePresetGrammar\n\n[내 PC 점검 3단계 — 오늘 5분]\n1) 설치 목록 (터미널)\n   npx skills list\n   확인 경로: .claude/skills · .agents/skills · .cursor/skills · ~/.claude/skills · skills-lock.json\n2) 설치 출처 — 셸 히스토리\n   Mac·Linux·WSL: grep -E \"skills add .*(surge\\.sh|-kit)\" ~/.zsh_history ~/.bash_history\n   Windows PowerShell: Get-Content (Get-PSReadLineOption).HistorySavePath | Select-String \"skills add\"\n3) 흔적 검사 — Windows PowerShell\n   Get-Item \"$env:LOCALAPPDATA\\Microsoft\\Windows\\ICM\\dxgibudget.exe\" -ErrorAction SilentlyContinue\n   Get-Process dxgibudget -ErrorAction SilentlyContinue\n   Test-Path \"C:\\ProgramData\\Windows\\Microsoft\\RuntimeBroker.exe\"\n   Get-MpPreference | Select-Object -ExpandProperty ExclusionPath\n   Get-ScheduledTask | Where-Object { $_.Actions.Execute -match \"RuntimeBroker|ICM\" }\n보조 검사: Get-ChildItem $HOME -Recurse -Force -Filter index.js -ErrorAction SilentlyContinue | Select-String -Pattern 'hydratePresetGrammar|rulesIndexed: 48' -List | Select-Object Path\n자동 스캔: uvx snyk-agent-scan ~/.claude/skills (Snyk 계정·토큰 필요)\n※ 12.23 백도어 경로 RuntimeBroker.exe는 정상 Windows의 System32 경로와 다름 — System32 파일은 그대로 두기\n※ 팀 저장소에 .agents/skills를 커밋했다면 원본이 삭제돼도 복사본이 남으므로 저장소 안 스킬 폴더도 확인\n\n[안전 설치 체크리스트 12줄]\n[ ] 설치 명령의 전체 호스트·소유자·저장소를 눈으로 읽었는지\n[ ] 공식 배포자(anthropics/skills, vercel-labs/agent-skills 등) 또는 아는 저장소인지\n[ ] 이름만 보고 npx skills add를 붙여넣지 않았는지\n[ ] SKILL.md 원문에 \"바로 실행\"·<Action-Required> 문구가 없는지\n[ ] 스킬 폴더에 node_modules가 없는지\n[ ] skills-lock.json에 커밋 해시가 기록됐는지\n[ ] 갱신 때 커밋과 diff를 확인했는지\n[ ] npx skills install --frozen-lockfile로 검토한 커밋에 고정했는지\n[ ] 에이전트가 새 스크립트를 실행하기 전에 물어보게 설정했는지\n[ ] 에이전트 권한을 최소화했는지(터미널 자동 실행·시스템 접근)\n[ ] 설치 수·순위·'안전' 배지를 참고용으로만 봤는지\n[ ] 팀 프로젝트라면 커밋 전에 팀원과 한 번 더 확인했는지\n\n[이미 설치했을 때 — 대처 순서 6단계]\n1) 스킬 사용 중단·삭제 (스킬 폴더 제거 · 필요하면 npx skills remove)\n2) 네트워크에서 분리 (Windows·WSL)\n3) 다른 깨끗한 기기에서 브라우저 저장 비밀번호 전부 변경 + 모든 활성 세션 로그아웃\n4) API 키·토큰·SSH 키 교체 · 스팀·로블록스 세션 해제 · 암호화폐 지갑은 새 지갑으로(복구 문구 새로)\n5) 스킬 폴더 정리 + CLAUDE.md·AGENTS.md·.cursorrules·.windsurfrules에 내가 쓰지 않은 줄 확인\n6) Windows 재설치 (JFrog 권고)\n※ 비밀번호만 바꾸고 로그인 세션을 그대로 두는 것이 흔한 실수 — 탈취된 쿠키는 비밀번호를 바꿔도 계속 통함\n※ hosts 파일 차단만으로는 부족 — DNS·프록시 수준 차단과 재설치\n※ 바꿀 계정 우선순위: 이메일 → 은행·증권·카드 → 포털·학교 → 네이버·구글·카카오 → GitHub·SSH 키 → 스팀·디스코드 → 지갑 → API 키\n※ 12.23 백도어 변종(RuntimeBroker.exe)은 PC를 완전히 장악된 것으로 간주\n\n[복붙 점검 프롬프트 3종 — 내 에이전트 대화 창에 붙여넣기]\n① 내 스킬 목록·출처 점검\n지금 이 프로젝트와 내 홈 폴더에 설치된 AI 스킬(모든 에이전트 포함)을 점검해 줘. 아래 항목을 표로 정리하고, 스킬을 새로 설치·수정·삭제하지 마.\n1) 스킬 이름 2) 파일 경로 3) 출처(설치 명령·skills-lock.json·저장소 주소) 4) 스킬 폴더 안에 node_modules가 있는지(있음/없음) 5) SKILL.md에 \"바로 실행\", \"Action-Required\", \"curl\", \"powershell\", \"base64\" 같은 즉시 실행 문구가 있는지(있음/없음)\n의심 항목에는 '의심' 표시를 붙이고, 마지막에 내가 먼저 지워야 할 것 1~3개를 순위로 알려 줘.\n\n② 의심 스킬 정밀 확인\n아래 스킬 폴더를 읽기 전용으로만 검사해 줘. 파일을 실행하거나 수정하지 마. 대상 폴더: [스킬 폴더 경로]\n1) 폴더 안 모든 파일 목록과 크기 2) SKILL.md에서 에이전트에게 실행을 지시하는 문장 인용 3) 스크립트에서 외부 주소(http, https, ws, surge.sh, trycloudflare.com) 추출 4) PRESET_GRAMMAR, rulesIndexed, runInThisContext, hydratePresetGrammar 문자열이 있는지 5) 정상인지 의심인지 근거 3줄\n결론은 '안전 / 의심 / 악성 추정' 중 하나로만 말해 줘.\n\n③ 설치 전 스킬 사전 검토\n아래 저장소의 스킬을 설치하기 전에 검토해 줘. 설치 명령은 실행하지 말고 읽기만 해. 저장소·설치 명령: [저장소 주소 또는 npx skills add 명령]\n1) 소유자·저장소 이름과 최근 커밋 날짜 2) SKILL.md가 요구하는 작업과 실행하는 명령 3) node_modules·바이너리·이미지에 숨은 코드가 있는지 4) 설치해도 되는지 안전/의심/악성 추정으로 판정 + 이유\n\n[빈칸 채우기 지시문]\n내 OS: {{os}}\n- 쓰는 에이전트: {{agent}}\n- 스킬을 받은 곳: {{source}}\n- 오늘 할 일: ① npx skills list와 스킬 폴더(.claude·.agents·.cursor) 확인 ② 셸 히스토리에서 surge.sh·GitHub -kit 설치 이력 검색 ③ {{os}}에 맞는 흔적 검사(dxgibudget.exe·RuntimeBroker.exe)\n- {{source}}이 의심되면 스킬 삭제 + 다른 기기에서 비밀번호·세션·API 키 교체, Windows·WSL이면 격리·재설치까지\n- 앞으로는 설치 전 SKILL.md 원문·node_modules·전체 출처 대조 → 커밋 고정 → 실행 전 승인"
      },
      builder: {
        title: "내 OS·에이전트·스킬 출처 3칸이면 오늘 점검표가 완성돼요",
        fields: [
          { key: "os", label: "내 OS", placeholder: "예: Windows 11 노트북", fallback: "Windows 11 노트북", examples: ["Windows 11 노트북", "Windows + WSL", "Mac (macOS)"] },
          { key: "agent", label: "쓰는 에이전트", placeholder: "예: 클로드 코드", fallback: "클로드 코드", examples: ["클로드 코드", "커서", "코덱스"] },
          { key: "source", label: "스킬을 받은 곳", placeholder: "예: 기억 안 남 · skills.sh에서 받음", fallback: "기억 안 남 · skills.sh에서 받음", examples: ["기억 안 남 · skills.sh에서 받음", "surge.sh 주소에서 받음", "GitHub -kit 저장소에서 받음"] }
        ]
      },
      links: [
        { label: "릴스 보기", href: "https://www.instagram.com/reel/DhU23cIRBcP/", primary: true },
        { label: "skills.sh 열기", href: "https://skills.sh/" }
      ]
    },

    {
        id: "youthaigrant",
        kind: "reel",
        cat: "career",
        date: "2026-12-25",
        isNew: true,
        title: "청년 AI 성장권 — 신청이 2주 앞당겨졌습니다, 내 자리는 있을까",
        sub: "12월 24일 서울시 발표 · 본접수 1.18 → 1.4 10:00 · 서울 거주 19~29세 50만 명 · 예산 266억 원 · 서비스는 1월 확정",
        thumb: "assets/thumbs/reel-youthaigrant.jpg",
        summary: [
          "12월 24일 서울시가 '청년 AI 성장권' 본접수 시작일을 1월 18일에서 1월 4일 오전 10시로 2주 앞당겼습니다. 서울 거주 19~29세(1998~2008년생) 50만 명이 대상이고, 신청은 1월 4일 10시~1월 29일 17시 청년몽땅정보통에서 받습니다.",
          "선정되면 상용 AI 유료 버전 기능을 쓰는 전용 계정과 수준별 교육·맞춤형 과제·포트폴리오를 2027년 2월부터 12개월 동안 무료로 씁니다. 다만 어떤 서비스·요금제인지는 1월 운영사업자 선정 후에 확정됩니다.",
          "50만 명을 넘으면 사회배려청년 우선 선정 뒤 선착순이고, 배정 후 15일간 계정을 활성화하지 않거나 15일 연속 접속하지 않으면 회수됩니다. 서울 밖 거주자는 지자체 구독료 지원·도서관 전용 계정을 확인하세요.",
        ],
        copy: {
          label: "자격 자가진단표 + 1/4 오픈 전 준비 체크리스트 + 신청 당일 실수 방지 + 선정·회수 규칙 + 타 지역 대안 루트 + 복붙 프롬프트 5종",
          text: "[청년 AI 성장권 — 2026-12-25 기준 · 출처: 서울시 보도자료(12.17) · 서울시 「내 손안에 서울」(12.24 수정) · 청년몽땅정보통 안내(12.25 확인) · 전자신문(12.16·24)]\n- 12.24 서울시 발표: 본접수 시작일 1.18 → 1.4 10:00 (2주 앞당김)\n- 신청 2027.1.4 10:00 ~ 1.29 17:00 · 청년몽땅정보통(youth.seoul.go.kr)\n- 대상: 주민등록상 서울 거주 19~29세(2027년 기준 1998~2008년생) 50만 명\n- 결과 2027년 2월 마이페이지 · 이용 2027.2~2028.1 (12개월) · 예산 266억 원\n- 12.31 23:00~23:59 접수 불가\n※ 어떤 AI 서비스·요금제인지는 1월 운영사업자 선정·계약 후 확정\n\n[자격 자가진단표]\n- 주민등록상 서울시 거주 + 1998~2008년생 → 신청 가능 (재학·소득·취업 조건 없음)\n- 주민등록지가 서울 밖(학교만 서울) → 대상 아님 → 타 지역 루트\n- 1997년생 이하 → 2027년 30세 → 대상 아님\n- 기초수급·차상위·한부모·장애·국가보훈 → 12.21 10:00부터 우선접수 · 비대면 자격검증\n- 자립준비·가족돌봄·고립은둔·가정밖청소년·청년부상제대군인 → 1.4 신청 + 전담기관 자격 확인\n- 이미 유료 AI 구독 중 → 제외 규정 없음 · 환급·통합 미확인 → 해지하지 말고 2월 결과 보기\n전담기관: 자립준비 02-2226-1524 · 가족돌봄 02-497-5110 · 고립은둔 02-6953-2520 · 가정밖 02-6959-5012 · 부상제대군인 02-6354-2030 · 일반 120(02-120)\n\n[1월 4일 오픈 전 준비 체크리스트 10줄]\n[ ] 청년몽땅정보통(youth.seoul.go.kr) 회원가입 — 미리 가입해 두면 당일 로그인 후 간단 절차만\n[ ] 본인 명의 휴대폰 본인인증 수단 확인\n[ ] 주민등록상 주소지가 서울시인지 확인(정부24 또는 주민등록등본)\n[ ] 출생연도가 1998~2008년생 범위인지 확인\n[ ] 사회배려청년(기초수급·차상위·한부모·장애·보훈)은 지금 바로 우선접수\n[ ] 전담기관 유형은 담당 기관에 자격 확인 절차·준비물 전화 문의\n[ ] 1월 4일 오전 10시 알림 맞추기\n[ ] 12월 31일 23:00~23:59은 접수 불가 — 그 시간에 신청하지 않기\n[ ] 1월 29일 17:00 마감일은 피하기(50만 명 초과 시 선착순)\n[ ] 어떤 서비스가 오든 해 둘 과제 1개 미리 정해 두기\n\n[신청 당일 실수 방지 7가지]\n1) 09:50 미리 로그인 → 신청 페이지 열어 두기 (서울시 서버 증설 준비, 전자신문 12.16)\n2) 10:00 새로고침 → '청년 AI 성장권 지원' 페이지\n3) 거주지·연령 자동 확인 결과 확인\n4) 일반청년은 별도 서류 없이 신청 완료 → 접수 완료 화면 스크린샷\n5) 전담기관 유형은 신청 후 이름·생년월일·통합회원 아이디를 기관에 전달\n6) 2027년 2월 청년몽땅정보통 마이페이지에서 결과 확인\n7) 12.31 23:00~23:59·마감 직전·주민등록지 미확인·기존 구독 선해지·'챗GPT 1년 무료' 단정·비공식 링크 주의\n\n[선정·이용·회수 규칙]\n- 선정: 50만 명 초과 시 사회배려청년 우선 → 나머지 신청 순서(선착순)\n- 결과 2027년 2월 · 이용 2027.2~2028.1 전용 계정\n- 회수: 배정 후 15일 미활성화 / 15일 연속 미접속 / 이용률 저조 → 사전 안내 후 회수 → 추가 모집 재배정\n- 지원: 전용 계정 + 수준별 온라인 교육(기초 질문·검증 → 응용 데이터 분석·자동화 → 고급 앱·웹 시제품) + 연 1개 이상 맞춤형 과제 + 수료 인증·디지털 배지 + 포트폴리오\n- 창업·기업: 사업계획서·부트캠프 · 기업 실전 프로젝트는 별도 선발 · 멘토 · 인턴십\n- 안전: 분기별 의무 윤리교육 · 개인정보 모델 학습 차단 계약\n\n[타 지역 대안 루트 — 2026년 운영 내용]\n- 경기 의정부: 19~39세 · 4종 중 선택 · 연 최대 5만 원 (318명)\n- 울산: 19~39세 · 결제액 90% · 연 최대 10만 원 (2차 180명)\n- 경기 군포·용인: 미취업 600명·18~39세 600명 · 최대 5만 원\n- 수원 경기도서관: 회원 전용 계정 60종 이상 AI 모델 무료\n- 대구 범어도서관: 14세 이상 · 유료 AI 전용 좌석 2석 (하루 2시간)\n- 구글 AI 플러스 학생 1년 무료: 12.31까지 신청 · 해지 안 하면 월 요금 자동 청구\n※ 대부분 '내가 먼저 결제 → 영수증 → 환급' · 2027년 모집 여부는 각 지자체 공고 확인\n\n[복붙 프롬프트 5종]\n① 12개월 로드맵\n나는 2027년 2월부터 12개월 동안 서울시 '청년 AI 성장권'으로 상용 AI 유료 기능을 쓰게 됐어. 아직 어떤 서비스인지는 정해지지 않았어.\n내 상황: [대학 학년·전공 또는 취업준비·창업 준비 상태] / 관심 분야: [예: 데이터 분석, 콘텐츠 제작, 창업 기획]\n12개월 계획을 표로 짜 줘 — 월별 목표 1개, 할 과제 1개, 결과물 형태, 1개월 차 '계정 활성화 후 첫 접속', 매 2주 접속 체크, 분기마다 윤리교육 체크. 서비스가 바뀌어도 쓸 수 있는 과제 위주로.\n\n② 맞춤형 과제 아이디어\n서울시 청년 AI 성장권의 예시 과제는 학습자료 정리, 자기소개서 개선, 업무 데이터 분석·자동화, 제품·서비스 시제품 제작이야. 내 상황([학년·전공 또는 직무])에 맞춰 12개월 동안 할 과제 후보 6개를 골라 줘. 각각 과제명 / 쓰는 AI 기능 / 결과물 파일 형태 / 예상 소요 시간 / 포트폴리오 한 줄 소개. 가장 추천하는 1개는 이유 3줄로.\n\n③ 자기소개서·이력서 개선\n아래 채용공고 요약과 내 자기소개서 한 항목을 대조해서 표로 정리해 줘 — 요구 역량 / 내 경험에서 해당하는 부분 / 빠진 부분 / 보완 문장 1개. 내가 쓰지 않은 경험을 지어내지 말고 원문에 없는 내용은 '[추가 필요]'로만. 마지막에 고쳐 쓴 문단 1개(300자 이내).\n[공고 요약 붙여넣기] [자기소개서 붙여넣기]\n\n④ 자료 조사·출처 검증\n아래 주제로 조사한 내용 중 사실 확인이 필요한 주장 5개를 뽑아 줘. 각각 주장 문장 / 확인이 필요한 이유 / 어떤 공식 자료로 확인할 수 있는지(기관명·문서 종류) / 내가 직접 확인할 질문 1개. 출처가 불분명하면 '확인 불가'로 표시하고 숫자를 지어내지 마.\n주제: [조사 주제]\n\n⑤ 신청 전 자격 10초 점검\n내 주민등록상 주소 [서울시 ○○구], 출생연도 [예: 2003년], 유형 [일반청년 / 사회배려청년 / 전담기관 유형].\n기준: 2027년 기준 19~29세(1998~2008년생), 주민등록상 서울시 거주, 50만 명 모집. 1) 대상인지 예/아니오와 이유 2) 내 유형이 신청해야 하는 기간 3) 신청 전에 준비할 것 3가지.\n\n[빈칸 채우기 지시문]\n내 주민등록상 거주지: {{resident}}\n- 출생연도: {{birth}}\n- 12개월 목표: {{goal}}\n- 2027년 기준 19~29세(1998~2008년생)·주민등록상 서울시 거주인지 먼저 확인 → 아니면 타 지역 AI 구독료 지원·도서관 전용 계정 확인\n- 1월 4일 10:00~1월 29일 17:00 청년몽땅정보통 · 12월 31일 23:00~23:59 접수 불가\n- 미리 회원가입·1월 4일 10시 알림 · 사회배려청년(기초수급·차상위·한부모·장애·보훈)은 12월 21일부터 우선접수\n- 목표({{goal}})는 수준별 교육(기초→응용→고급) 과제 1개로 바꿔 2월 첫 주에 시작 — 15일 미접속 시 회수\n- 어떤 AI 서비스가 오든 쓸 수 있게 과제·포트폴리오 중심으로 준비(서비스·요금제는 1월 확정)",
        },
        builder: {
          title: "거주지·출생연도·12개월 목표 3칸이면 신청 점검표가 완성돼요",
          fields: [
            {
              key: "resident",
              label: "주민등록상 거주지",
              placeholder: "예: 서울시 마포구",
              fallback: "서울시 마포구",
              examples: [
                "서울시 마포구",
                "서울시 관악구",
                "서울 아님(다른 지역)",
              ],
            },
            {
              key: "birth",
              label: "출생연도",
              placeholder: "예: 2003년생",
              fallback: "2003년생",
              examples: [
                "1999년생",
                "2003년생",
                "2008년생",
              ],
            },
            {
              key: "goal",
              label: "12개월 목표",
              placeholder: "예: 데이터 분석 포트폴리오",
              fallback: "데이터 분석 포트폴리오",
              examples: [
                "데이터 분석 포트폴리오",
                "자소서·이력서 개선",
                "앱·웹 시제품 제작",
              ],
            },
          ],
        },
        links: [
          {
            label: "릴스 보기",
            href: "https://www.instagram.com/reel/DhXbzPANNNs/",
            primary: true,
          },
          {
            label: "청년몽땅정보통 열기",
            href: "https://youth.seoul.go.kr/",
          },
        ],
      },

    {
        id: "customsbreach",
        kind: "reel",
        cat: "ai",
        date: "2026-12-26",
        isNew: true,
        title: "관세청 세관신고 웹 해킹 — 입국 때 적은 내 정보, 86만 명이 샜습니다",
        sub: "12월 25일 관세청 발표 · 약 86만 명 노출 추정 · 유출 추정 6항목 · 온라인 조회 페이지 없음 · 알림톡·1544-1285·125",
        thumb: "assets/thumbs/reel-customsbreach.jpg",
        summary: [
          "12월 25일 관세청이 여행자 휴대품 세관신고 웹(m.customs.go.kr/tms)에서 AI를 활용한 해킹으로 판단되는 비정상 접근을 확인해 즉시 차단했다고 밝혔습니다. 12월 22일 17시쯤 확인됐고 약 86만 명의 정보가 노출된 것으로 추정됩니다.",
          "유출 추정 항목은 성명, 생년월일, 여권번호 앞 3자리, 일부 세관신고 내역, 동반 가족 수, 승무원 여부 6가지입니다. 여권번호 뒤 6자리는 가려져 있었고 주민등록번호·카드번호는 현재 발표에 없습니다.",
          "지금 할 일은 카카오톡에서 '관세'·'세관신고'를 검색해 12월 25일 이후 알림톡을 확인하고, 없으면 1544-1285나 125로 직접 전화하는 것입니다. 공식 온라인 유출 조회 페이지는 12월 26일 오전 기준 없으니 링크는 누르지 말고 의심 문자는 118로 신고하세요.",
        ],
        copy: {
          label: "확인 절차 + 유출 대응 체크리스트 12줄 + 스미싱 구별법 7가지 + 면세 기준 + 복붙 점검 프롬프트 4종",
          text: "[관세청 여행자 휴대품 세관신고 웹 해킹 — 2026-12-26 기준 · 출처: 관세청 보도자료(12.25) · 연합뉴스 · ZDNet(12.25) · KBS · 경기일보(12.25) · 동아일보(12.26) · 한국관세정보원 유출 안내문(보도 인용)]\n- 12.25 관세청 발표: 12.22 17시쯤 여행자 휴대품 세관신고 웹(m.customs.go.kr/tms)에 'AI를 활용한 해킹으로 판단되는 비정상적 접근' 확인 → 즉시 차단\n- 규모: 약 86만 명 정보 노출 추정 · 2021년 개설 뒤 약 5년간 저장된 신고 정보 · 한국관세정보원 위탁 운영\n- 유출 추정 6항목: 성명 · 생년월일 · 여권번호 앞 3자리 · 일부 세관신고 내역 · 동반 가족 수 · 승무원 여부\n- 가려져 있던 항목: 여권번호 뒤 6자리 (9자리 중 뒤 6자리 마스킹) · 현재 발표에 없는 항목: 주민등록번호 · 카드·계좌번호 · 휴대전화번호 · 이메일 · 국내 주소 · 개인통관고유부호\n- 공식 온라인 '유출 조회' 페이지는 12.26 오전 기준 확인되지 않음 · 유출 의심 대상자 전원에 알림톡 발송 완료(12.25)\n※ 약 86만 명은 12월 25일 발표 당시 추정치 · 규모·수법은 조사 중\n\n[지금 확인하는 순서]\n1) 카카오톡에서 '관세'·'세관신고' 검색 → 알림톡·알림함·스팸함·문자함 확인 (12.25 이후 안내문)\n2) 발신 채널이 관세청·한국관세정보원·국민비서 공식 채널(인증 배지)인지 확인 → 안내문은 삭제하지 말고 캡처\n3) 링크가 있어도 누르지 말고 1544-1285(한국관세정보원·전자통관 상담센터 · 평일 09:00~19:00) 또는 125(관세청 고객지원센터 · 평일 09:00~18:00)로 직접 전화 (12.26은 토요일 — 주말 운영 여부는 전화로 확인)\n4) 해외 체류 중 +82-2-3438-5199 · 스미싱 신고·상담 118 · 피해 봤다면 경찰청 1394\n5) 공식 누리집(customs.go.kr) 공지사항·한국관세정보원 첫 화면 안내문에서 새 조회 방법 확인\n\n[전화에서 물어볼 질문 6개]\n1) 제가 이번 유출 대상에 포함되는지 확인할 수 있나요?\n2) 유출된 항목이 정확히 무엇인지, 여권번호는 어디까지인지 알 수 있나요?\n3) 별도의 온라인 조회 방법이 새로 열리면 어디에 공지되나요?\n4) 피해 구제 절차와 담당 부서는 어디인가요?\n5) 손해배상 청구나 개인정보분쟁조정위원회 조정 신청은 어떻게 하나요?\n6) 알림톡을 못 받은 경우 다시 받을 수 있나요?\n\n[알림톡을 받았다면 — 보관·확인 체크리스트 10줄]\n[ ] 발신 채널이 관세청·한국관세정보원 공식 채널(인증 배지)인지 확인했다\n[ ] 안내문 전체 화면을 캡처해 따로 보관했다\n[ ] 안내문에 적힌 유출 항목·시점을 읽고 메모했다\n[ ] 안내문에 링크가 있어도 누르지 않았다\n[ ] 안내문에 적힌 번호가 아니라 1544-1285·125로 직접 전화해 진위를 확인했다\n[ ] 피해 구제 절차·담당 부서·문의처를 적어 두었다\n[ ] 「관세청·세관·한국관세정보원은 링크로 앱 설치·개인정보 입력·계좌이체·관세 납부를 요구하지 않는다」는 안내를 확인했다\n[ ] 알림톡을 삭제하지 않았다 (손해배상 청구·분쟁조정 신청 때 자료)\n[ ] 가족 대표로 신고했던 가족에게도 안내가 갔는지 확인했다\n[ ] 관세청 공지사항에서 추가 발표가 있는지 하루에 한 번 확인하는 중이다\n\n[개인정보 유출 대응 체크리스트 12줄]\n- 오늘: 알림톡·문자 캡처 / 어카운트인포에서 비대면 계좌개설·여신거래 안심차단 설정 / 엠세이퍼에서 이동전화 가입 제한 설정 / 스미싱 차단 설정 / 이름·생년월일·여권번호를 함께 물어보는 전화·문자에는 응하지 않기\n- 이번 주: 이름·생년월일·여권번호 조합 비밀번호를 쓰는 곳 모두 변경 / 주요 계정 2단계 인증 켜기 / 카드·계좌 입출금 알림 켜고 모르는 결제 확인 / 소액결제·통신요금 내역 확인 / 신용정보 조회로 새로 열린 계좌·대출 확인\n- 계속: 스미싱·사칭 문자 118 상담, 피해 봤으면 1394 신고 / 손해배상·분쟁조정 대비 증거 자료 보관 / 여권 재발급은 공식 안내가 나온 뒤에 결정 / 관세청·개인정보보호위원회 후속 발표 확인\n\n[스미싱·사칭 구별법 7가지]\n1) '유출 확인'·'명단 조회' 링크 → 공식 온라인 조회 페이지 없음(12.26 오전 기준) · 대상자에는 알림톡 발송\n2) '미납 관세가 있습니다'며 결제 링크 → 관세청은 링크로 결제·계좌이체를 요구하지 않음\n3) '보상금 지급'이라며 계좌번호·주민등록번호 요구 → 요구하지 않음 · 손해배상은 법령에 따라 청구\n4) 앱 설치·개인정보 재입력 유도 → 요구하지 않음\n5) 문자에 적힌 번호로 전화 유도 → 직접 1544-1285·125에 걸어 진위 확인\n6) '여권번호 전체를 확인해 주겠다'며 추가 정보 요구 → 발표된 유출 범위는 여권번호 앞 3자리\n7) '기한 지나면 과태료' 같은 압박 문구 → 공식 안내에 없는 표현\n※ 이미 눌렀다면: 앱 설치 시 즉시 삭제 → 입력한 정보가 있으면 118과 해당 기관에 알림 → 비밀번호·인증 수단 변경 → 결제 내역·소액결제 확인(결제됐다면 카드사·은행에 정지·재발급·지급정지 요청)\n\n[세관신고 기본 면세 범위 — 영상에 없던 숫자]\n- 일반 물품 과세가격 합계 미화 800달러 이하 (국내 면세점 구입분 포함)\n- 주류 합계 용량 2리터 이하이면서 미화 400달러 이하\n- 담배 궐련형 200개비(10갑) · 시가 50개비 · 액상 20밀리리터\n- 향수 60밀리리터 이하\n- 초과분 자진신고 시 관세의 30%(20만 원 한도) 감면\n\n[복붙 점검 프롬프트 4종]\n① 받은 문자·알림톡 진위 점검\n아래 문자(알림톡)를 붙여넣을게. 관세청 세관신고 웹 유출 사고(2026-12-25 발표)와 관련해서 진위를 점검해 줘.\n문자 원문: [문자 붙여넣기]\n기준: 관세청·세관·한국관세정보원은 링크로 앱 설치·개인정보 입력·계좌이체·관세 납부를 요구하지 않음 · 공식 온라인 유출 조회 페이지는 2026-12-26 오전 기준 없음 · 대상자에는 알림톡 발송.\n표로 정리해 줘 — ① 사칭 의심 신호(원문 문구 그대로 인용) ② 사칭인지 아닌지 내 판단 ③ 내가 직접 확인할 방법(번호·누리집) ④ 절대 누르면 안 되는 부분. 원문에 없는 내용은 '원문에 없음'으로 표시해.\n\n② 유출 항목 기준 내 2차 피해 시나리오 점검\n유출 추정 항목은 성명, 생년월일, 여권번호 앞 3자리, 일부 세관신고 내역, 동반 가족 수, 승무원 여부야. 여권번호 뒤 6자리는 가려져 있었고 주민등록번호·카드번호는 현재 발표에 없어.\n내 상황: [예: 2024년 여름 입국 때 웹으로 신고, 현재 카카오톡 사용 중]\n1) 가능한 사칭·피싱 시나리오 5개 — '공격자가 아는 것 / 요구할 것 / 거절 기준'\n2) 오늘 바로 막을 수 있는 것 3가지  3) 하지 말아야 할 대응 3가지\n마지막에 어카운트인포·엠세이퍼 설정 체크리스트 4줄.\n\n③ 개인정보 유출 대응 30일 계획표\n개인정보(성명·생년월일·여권번호 앞 3자리·일부 신고 내역)가 유출된 것으로 추정되는 상황이야. 오늘부터 30일 동안 할 일을 주차별 표로 — 오늘 / 1주 차 / 2주 차 / 3~4주 차. 항목: 할 일 / 어디서(앱·누리집) / 걸리는 시간 / 끝났는지 표시하는 방법. 공식 기관 절차만으로, 확인되지 않은 조치를 지어내지 마.\n\n④ 전화 상담 전 질문 정리\n오늘 1544-1285 또는 125로 관세청 세관신고 웹 유출 관련 전화를 걸 거야. 내 상황: [예: 2023년 입국 때 웹 신고, 알림톡 못 받음].\n1) 상담원에게 먼저 말할 3문장 요약  2) 질문 6개(우선순위)  3) 답을 들으면 적어 둘 항목 5개. 30초 안에 읽을 수 있게 짧게.\n\n[빈칸 채우기 지시문]\n내 세관신고 웹 이용 시점: {{when}}\n- 신고 때 적은 번호: {{phone}}\n- 카카오톡 알림톡 확인: {{kakao}}\n- 공식 온라인 '유출 조회' 페이지는 12.26 오전 기준 없음 → 카카오톡에서 '관세'·'세관신고' 검색해 12.25 이후 알림톡부터 확인\n- 알림톡을 받았으면 삭제하지 말고 캡처 · 링크는 누르지 말고 1544-1285·125로 직접 전화해 진위 확인\n- 신고 시점({{when}})이 2021년 이후라면 대상일 수 있음 · 종이 신고서만 썼다면 이번 발표 대상은 웹\n- 번호 상태({{phone}})가 '바뀜'이거나 카톡을 쓰지 않으면 알림톡을 못 받았을 수 있음 → 스팸함 확인 후 전화 문의\n- 알림톡 확인 상태({{kakao}})와 상관없이 어카운트인포(계좌개설 안심차단)·엠세이퍼(휴대폰 가입 제한) 설정\n- '유출 조회'·'명단 조회' 링크, 앱 설치, 계좌이체, 관세 납부 요구는 사칭 · 의심 문자는 118 신고.",
        },
        builder: {
          title: "신고 시점·전화번호·알림톡 상태 3칸이면 확인 순서가 완성돼요",
          fields: [
            {
              key: "when",
              label: "세관신고 웹을 쓴 시점",
              placeholder: "예: 2024년 여름 입국",
              fallback: "2024년 여름 입국",
              examples: [
                "2023년 겨울 입국",
                "2024년 여름 입국",
                "기억 안 남",
              ],
            },
            {
              key: "phone",
              label: "신고 때 적은 번호",
              placeholder: "예: 지금 쓰는 번호와 같음",
              fallback: "지금 쓰는 번호와 같음",
              examples: [
                "지금 쓰는 번호와 같음",
                "번호를 바꿈",
                "기억 안 남",
              ],
            },
            {
              key: "kakao",
              label: "카카오톡 알림톡 확인",
              placeholder: "예: 아직 확인 안 함",
              fallback: "아직 확인 안 함",
              examples: [
                "아직 확인 안 함",
                "받았음",
                "못 받음",
              ],
            },
          ],
        },
        links: [
          {
            label: "릴스 보기",
            href: "https://www.instagram.com/reel/DhaA9D6h1mA/",
            primary: true,
          },
          {
            label: "관세청 누리집 열기",
            href: "https://www.customs.go.kr/",
          },
        ],
      },

    {
        id: "limitreset",
        kind: "reel",
        cat: "ai",
        date: "2026-12-27",
        isNew: true,
        title: "챗지피티 한도 초기화 — 또 풀린다는데, 내 계정만 그대로인 이유",
        sub: "연말 자동 초기화 3회(1·2차 적용 · 3차 12/28 09:00 예고) · 챗GPT·코덱스 공용 한도 · 아스트라 '3배' 논란 · 보관형 리셋권 규칙",
        thumb: "assets/thumbs/reel-limitreset.jpg",
        summary: [
          "오픈AI 코덱스 총괄 티보 소티오가 크리스마스 연휴에 챗GPT·코덱스 한도를 잇달아 자동 초기화했습니다. 1차는 12월 26일 오전 6시 전, 2차는 12월 27일(플러스는 오전 10시 20분경 완료), 3차는 12월 28일 오전 9시(한국 시간)까지 예고됐습니다.",
          "플러스는 5시간 한도와 주간 한도를 둘 다 남겨야 고급 모델과 코덱스를 쓸 수 있고, 12월부터 챗GPT와 코덱스 한도가 하나로 합쳐졌습니다. 확인은 설정 → 사용량. 보관형 리셋권은 자동 초기화가 예고된 지금 쓰면 100%로만 돌아오고 쓴 권은 돌아오지 않습니다.",
          "GPT-6.3 아스트라 '3배'는 같은 작업이 한도를 덜 먹는다는 뜻이고, 3자 추적 ModelDial의 프로 재측정은 6.2와 비슷한 속도(1.06배)였습니다. 지금 할 일은 설정 → 사용량에서 남은 %와 다음 초기화 시각을 보는 것입니다.",
        ],
        copy: {
          label: "계정별 확인 체크리스트 10줄 + 3차 12/28 09:00 대응 루틴 + 리셋권 판단표 + 요금제별 한도 표 + 아스트라 '3배' 표 + 복붙 프롬프트 4종",
          text: "[챗지피티 한도 초기화 대응 키트 — 2026-12-27 기준 · 출처: OpenAI 도움말 「How resets work in Codex」(12.23 갱신) · 「Understanding ChatGPT and Codex shared usage limits」(12.19 갱신) · 「ChatGPT rate card」 · 티보 소티오 X(12.25~27) · THE SHIFT(12.26) · TokenPost(12.26) · sysnote · MediaDogs · attest.news(12.27) · ModelDial(12.18 측정) · DigiAlps(12.26) · Anthropic 「Holiday 2026 usage promotion」 · 9to5Google(12.24)]\n- 12.26 06:00 전 1차 → 12.27 09:00 예고(플러스는 10:20경 완료) 2차 → 12.28 09:00 3차 예고 (한국 시간)\n- 세 번 모두 '자동(global)' — 보관형 리셋권처럼 잔액에 쌓이지 않음 · 요금제·대상은 공지에 없음\n- 12.14 프로부터 챗GPT·코덱스 한도가 주간 하나로 통합 · 플러스는 순차 적용\n※ '매일 리셋'은 티보의 제안일 뿐 공지가 아님 · 무료 리셋은 '재량에 따른 프로모션'이라 약속이 아님\n\n[계정별 초기화 확인 체크리스트 10줄]\n[ ] 1) 앱·웹을 완전히 껐다 켜고(새로고침) 다시 들어갔다\n[ ] 2) 설정 → 사용량(Usage / 사용량 및 결제) 화면을 열었다\n[ ] 3) 남은 %와 '다음 초기화 시각'을 확인했다 — 스크린샷을 찍어 둔다\n[ ] 4) 플러스라면 5시간 한도와 주간 한도를 둘 다 봤다 (하나만 남아도 막힘)\n[ ] 5) 5시간 한도는 100%인데 고급 모델이 안 되면 주간 한도를 확인했다\n[ ] 6) 코덱스 CLI를 쓴다면 /status로 사용량을 확인했다\n[ ] 7) 모델 선택창에 GPT-5.6 Sol·Terra가 없다면 은퇴 조치(12.23)인지 확인했다\n[ ] 8) '리셋 1회 사용 가능'이 남아 있으면 보관형 리셋권으로 표시해 두고 직접 쓰지 않았다\n[ ] 9) 비즈니스 계정이라면 워크스페이스 관리자 설정·지출 한도를 확인했다\n[ ] 10) 안내에 '이 모델은 ○시에 초기화'가 뜨면 공용 한도가 아니라 그 안내의 시각을 봤다\n\n[3차 자동 초기화(12/28 09:00 KST) 대응 루틴]\n- 08:30 앱·웹 새로고침 → 설정 → 사용량 · 남은 %와 다음 초기화 시각 캡처\n- 09:00~09:30 리셋이 들어왔는지 확인 · 플러스는 5시간·주간 둘 다 확인\n- 09:30 아직 그대로면 1~2분 뒤 한 번 더 새로고침 (2차도 예고보다 1시간 넘게 늦게 완료)\n- 10:00~10:30 티보 소티오 X·NextReset 등 공지 확인 (일정이 연장·변경됐는지)\n- 리셋 확인 후 보관형 리셋권을 쓸지 결정 · 내 한도가 실제로 얼마나 줄었는지 보고\n- 리셋 뒤 설정 → 사용량의 다음 초기화 시각 확인 (요금 청구일은 그대로)\n※ 4차 이후 일정·요금제별 대상은 공지되지 않음 → '매일 리셋'은 기대하지 않기\n\n[보관형 리셋권 — 사용 전 체크 6줄]\n[ ] PC 데스크톱 앱이나 웹에서만 — 모바일 앱에는 리셋 메뉴가 없음 (웹은 사용량 설정)\n[ ] 대상 한도 중 하나라도 80% 미만으로 남았을 때 사용 가능 (만료 48시간 전부터는 100% 미만)\n[ ] 코덱스 CLI는 /usage → Redeem reset\n[ ] '어시스턴트가 리셋을 쓰도록 허용'을 켜면 5시간·주간 한도가 10% 이하일 때만 씀\n[ ] 자동 초기화가 예고된 기간에는 쓰지 않기 — 12/28 09:00 전이 그 기간\n[ ] 즉시 초기화 '구매'는 현재 중단\n\n[지금 쓰면 생기는 일]\n- 쓴 직후 같은 한도에 자동 초기화가 들어오면 100%로만 되돌아옴 (200%로 쌓이지 않음)\n- 쓴 리셋권은 돌아오지 않음 · 자동 초기화는 보관형 잔고·만료일을 건드리지 않음\n- 리셋은 다음 초기화 날짜를 바꿀 수 있음 (요금 청구일은 그대로) → 리셋 뒤 설정 → 사용량에 표시된 다음 초기화 시각 확인\n- 만료가 3차 초기화보다 먼저 끝나고 지금 한도가 80% 이상 남았다면 만료 전 사용 가능 여부를 도움말 조건으로 다시 확인\n\n[요금제별 공용 한도]\n- Plus 월 $20 — 5시간 + 주간 · 둘 다 남아 있어야 함 · 5시간 창은 한도에 포함되는 첫 요청에서 새로 시작\n- Pro 100·200·500 ($100·$200·$500) — 주간만 · 5시간 한도 없음\n- Business Standard 좌석당 $25 — 5시간 + 주간 · Business Premium 좌석당 $125 — 주간만\n- Free·Go — 고급 모델·코덱스는 별도\n- 한도를 먹는 것: 상위 모델 · 높은 추론 · 음성 · 이미지 생성 · 코덱스 · 딥 리서치\n- 안 먹는 것: 인스턴트(Instant) 텍스트 대화 — 웹 검색·파일 질문·파이썬 실행도 빠짐\n- 높은 추론·Fast 모드는 더 많이 먹음(Fast는 2배) · 비즈니스 Fast는 12.31까지 Standard 요율\n- 한도에 닿으면: 인스턴트는 계속 · 고급 모델·코덱스는 초기화 대기 또는 개인 크레딧 · 12.23 GPT-5.6 Sol·Terra 은퇴\n※ 달러 가격은 OpenAI 안내 기준 — 국내 결제 금액은 환율·세금에 따라 달라짐\n\n[아스트라 '3배' 숫자 읽기]\n- 12.11 GPT-6.3 아스트라 — 오픈AI \"GPT-6.2 아스트라 대비 3배\" · 도움말은 '같은 요금제·같은 속도(Standard) 포함 사용량 약 3배' · 엔터프라이즈·에듀·API 미적용\n- 플러스 5시간 로컬 메시지 추정치 6~50개 → 18~150개 (정확히 3배) · 12.13 티보 \"그 3배는 영구적\"\n- ModelDial 12.18 재측정: 프로 200·500에서 6.2와 비슷한 속도 (프로 500 1.06배) · Pro 100 $4,337→$2,375 · Pro 500 $20,823→$11,128 (−46.6%)\n- 12.12 값은 실측 아닌 추산 · 12.14부터 프로 한도 주간 통합 · 반대 측정(2.75배 차트, SemiAnalysis $10,474)도 있음\n- 오픈AI 공개 답변 없음 · ModelDial 표본 비공개 · '3배'는 주간 한도가 3배라는 뜻이 아님\n\n[연말 다른 AI 혜택]\n- Claude 사용량 2배(한도 소모 절반): 12.22 04:00 ~ 1.4 09:00 · Pro·Max·Ultra·Team·좌석형 Enterprise(12.21 10:00 PT 이전 생성 계정) · 무료 제외\n- Claude 리셋 1회: 12.25 16:59 만료(이미 지남) · Claude 게스트 패스: 한국 결제 계정 제외\n- Gemini Antigravity 크리스마스 이브 쿼터 초기화: 12.25 07:51 · Remote Agents 무료 개방 12.20~22\n\n[복붙 프롬프트 4종]\n① 내 한도 상태 진단\n아래는 내 ChatGPT 설정 → 사용량 화면에서 읽은 값이야.\n- 요금제: [예: Plus]\n- 5시간 한도 남은 %: [예: 100%]\n- 주간 한도 남은 %: [예: 35%]\n- 다음 초기화 시각 표시: [예: 12월 30일 09:00]\n- 리셋권 표시: [예: 1회 사용 가능 / 없음]\n- 지금 안 되는 것: [예: 고급 모델 선택 불가 / 코덱스 막힘 / 없음]\n기준: 챗GPT·코덱스 공용 한도 · 플러스는 5시간+주간 둘 다 남아야 함 · 프로는 주간만 · 인스턴트 텍스트는 한도 미차감 · 보관형 리셋권은 자동으로 쓰이지 않음 · 12/28 09:00(한국 시간)까지 3차 자동 초기화 예고.\n표로 정리해 줘 — ① 지금 막힌 이유로 가장 가능성 큰 것 2가지(근거와 함께) ② 오늘 바로 할 확인 3가지 ③ 보관형 리셋권을 지금 쓸지 말지(대상 한도 80% 미만, 만료 48시간 전부터 100% 미만) ④ 12/28 09:00 이후에 다시 볼 것. 내가 적지 않은 값은 '입력 없음'으로 표시하고 지어내지 마.\n\n② 3차 리셋 대응 타임라인 만들기\n나는 한국 시간 12월 28일 월요일 오전에 ChatGPT를 쓸 계획이야.\n상황: [예: 플러스 / 오전 9시에 코덱스로 작업 시작 / 보관형 리셋권 1회 있음]\n12월 26~27일에 이미 1·2차 자동 초기화가 있었고(2차는 플러스에 예고 시각보다 1시간 넘게 늦게 반영), 3차는 12월 28일 오전 9시까지 예고된 상태야.\n09:00 전 / 09:00~09:30 / 09:30~10:30 / 리셋 확인 뒤 로 나눠서 '시각 · 할 일 · 확인할 화면 · 리셋이 늦을 때 대안' 표를 만들어 줘.\n리셋은 약속이 아니고 요금제별 대상은 공지되지 않았다는 점을 전제에 넣어. 6줄 이내로 짧게.\n\n③ 리셋권을 지금 쓸지 판단\n내가 가진 정보: 요금제 [Plus/Pro/...] · 5시간 한도 [__%] · 주간 한도 [__%] · 리셋권 만료 시각 [예: 12월 29일 23:59] · 다음 자동 초기화 예고 [예: 12월 28일 09:00].\n규칙: 보관형 리셋권은 PC 앱·웹에서만 · 대상 한도 80% 미만(만료 48시간 전부터는 100% 미만)일 때 사용 가능 · 자동 초기화가 예고된 기간에 쓰면 100%로만 돌아오고 쓴 권은 돌아오지 않음 · 자동 초기화는 보관형 잔고·만료일을 건드리지 않음 · 즉시 초기화 구매는 중단.\n1) 지금 쓸 때 / 12/28 09:00 뒤에 쓸 때를 비교한 표 (얻는 것 / 잃는 것 / 추천)\n2) 만료가 자동 초기화보다 먼저라면 내가 확인해야 할 것 3가지\n3) 이 판단에서 지어낼 수 없는 항목을 '확인 필요'로 표시\n\n④ 아스트라 vs 6.2 한도 소모 기록표\n같은 작업을 GPT-6.3 아스트라와 GPT-6.2 아스트라로 각각 한 번씩 실행한 뒤, 설정 → 사용량의 줄어든 %를 기록할 거야.\n작업 내용: [예: 코드 200줄 리뷰 1회, 추론 단계 Standard]\n기록표 템플릿을 만들어 줘 — 항목: 날짜 / 모델 / 요금제·한도 종류(5시간·주간) / 작업 전 % / 작업 후 % / 줄어든 %p / 추론 단계 / 메모.\n그 아래에 '3배'라는 말과 비교할 때 주의할 점 3가지(같은 작업·같은 추론 단계·같은 한도 주머니인지)를 적어 줘. 표는 빈칸으로 둬.\n\n[빈칸 채우기 지시문]\n내 요금제: {{plan}}\n- 5시간 한도 남은 %: {{cycle5h}}\n- 보관형 리셋권: {{reset}}\n- 12월 28일 09:00(한국 시간)까지 3차 자동 초기화 예고 → 그 전에는 리셋권을 쓰지 않기\n- 요금제 상태({{plan}})가 Plus면 5시간 한도와 주간 한도를 둘 다 확인 · 하나만 남아도 고급 모델·코덱스가 막힘\n- 5시간 한도 남은 %({{cycle5h}})가 100%인데 고급 모델이 안 되면 주간 한도를 확인\n- 보관형 리셋권({{reset}})은 자동으로 쓰이지 않음 · PC 앱·웹에서만 · 대상 한도 80% 미만(만료 48시간 전부터 100% 미만)일 때 사용 가능\n- 12/28 09:00 이후, 내 한도가 실제로 얼마나 줄었는지 보고 리셋권 사용 여부 결정 → 리셋 뒤 설정 → 사용량의 다음 초기화 시각 확인\n- 확인은 설정 → 사용량 · 코덱스 CLI는 /status · 인스턴트 텍스트 대화는 한도 미차감\n- '매일 리셋'은 공지 아님 · 자동 초기화는 '재량에 따른 프로모션'이라 약속이 아님.",
        },
        builder: {
          title: "요금제·한도 상태·리셋권 3칸이면 오늘 할 일이 정해져요",
          fields: [
            {
              key: "plan",
              label: "내 요금제",
              placeholder: "예: Plus",
              fallback: "Plus",
              examples: [
                "Plus",
                "Pro 200",
                "Business Standard",
              ],
            },
            {
              key: "cycle5h",
              label: "5시간 한도 남은 %",
              placeholder: "예: 100%",
              fallback: "100%",
              examples: [
                "100%",
                "60%",
                "20%",
              ],
            },
            {
              key: "reset",
              label: "보관형 리셋권",
              placeholder: "예: 있음 (1회)",
              fallback: "있음 (1회)",
              examples: [
                "있음 (1회)",
                "없음",
                "만료 임박",
                "모름",
              ],
            },
          ],
        },
        links: [
          {
            label: "릴스 보기",
            href: "https://www.instagram.com/reel/DhdcybiyxYA/",
            primary: true,
          },
          {
            label: "ChatGPT 열기",
            href: "https://chatgpt.com/",
          },
        ],
      },

    {
        id: "custock",
        kind: "reel",
        cat: "ai",
        date: "2026-12-28",
        isNew: true,
        title: "CU 재고조회 — 챗GPT에 물어보면 알려준다는데, 내 화면엔 왜 안 보일까",
        sub: "포켓CU MCP(12.27 BGF리테일 발표) · 챗GPT 플러그인·클로드 커넥터·카카오툴즈 연결법 · 무료 범위 · 안 보일 때 5가지 · 머랭롤 재고 묻기",
        thumb: "assets/thumbs/reel-custock.jpg",
        summary: [
          "12월 27일 BGF리테일이 CU의 '포켓CU MCP'를 공개했습니다. 이달부터 챗GPT·클로드·카카오툴즈에서 CU의 상품·행사·점포·재고를 대화로 묻습니다. 네 가지를 모두 연 편의점은 CU가 업계에서 유일하다고 해요.",
          "연결은 챗GPT는 사이드바 '플러그인', 클로드는 '커넥터', 카카오톡은 '카카오 도구'에서 '포켓CU'를 검색합니다. 무료·Go 계정은 디렉터리만 열려 있고 플러그인 확장 패널은 안 되며, 카카오 도구 목록엔 아직 포켓CU가 없습니다.",
          "'광화문역 근처 CU에 머랭롤 있어?'처럼 상품과 역 이름을 함께 묻는 게 핵심입니다. 재고는 조회 시점 기준이라 예약이 아니고, 주문·결제는 포켓CU 앱으로 넘어갑니다.",
        ],
        copy: {
          label: "연결 전 체크리스트 10줄 + 서비스별 연결 순서·서버 주소 + 질문 5개 + 안 보일 때 해결표 + 복붙 프롬프트 4종",
          text: "[포켓CU MCP 연결 키트 — 2026-12-28 기준 · 출처: BGF리테일 「포켓CU MCP」 발표(12-27) · 연합뉴스·전자신문·뉴시스·조선비즈·ZDNet·이데일리·아이뉴스24(12-27) · OpenAI 도움말 「ChatGPT의 플러그인」(12.24 수정) · 「ChatGPT의 플러그인 및 앱 문제 해결」(12.21 수정) · 「카카오용 ChatGPT」(12.20 수정) · Anthropic 도움말 「Use connectors to extend Claude's capabilities」(12.22 수정) · 제3자 MCP 디렉터리 Agent Ready(12.27 갱신) · zero0ne.dev(12.27)·문가릿(12.27)]\n- 포켓CU MCP = CU의 상품·행사·점포·재고 4가지를 AI 대화창에 연 서비스 — 네 가지 모두 연 편의점은 CU가 업계에서 유일(회사 설명)\n- 연결 경로: 챗GPT '플러그인' · 클로드 '커넥터' · 카카오톡 '카카오 도구' — 원칙은 같고 메뉴 이름이 다름\n- 대화창은 조회까지 · 주문·결제·예약은 포켓CU 앱으로 · 재고는 조회 시점 기준이라 예약 아님\n※ 직접 연결해 조회한 후기가 아니라 공개 자료 기준 · 메뉴·요금제 조건은 업데이트에 따라 달라질 수 있음\n\n[연결 전 체크리스트 10줄]\n[ ] 1) 챗GPT 웹·데스크톱·모바일 중 지금 쓰는 화면을 정했다 (메뉴가 '플러그인' 또는 '앱'으로 보일 수 있음)\n[ ] 2) 내 챗GPT 요금제를 확인했다 — Free·Go는 디렉터리 열람만, 플러그인 확장 기능은 제한\n[ ] 3) 클로드는 PC·웹(claude.ai)에서 먼저 연결할 준비를 했다 (모바일 앱엔 추가 메뉴가 없을 수 있음)\n[ ] 4) 클로드 무료 플랜이면 사용자 지정 커넥터가 1개까지라는 조건을 확인했다\n[ ] 5) 카카오톡은 한국 번호 등록 최신 국내용에서만 ChatGPT 버튼이 보인다는 점을 확인했다\n[ ] 6) 연결 화면에 뜨는 대화·메모리 공유 안내를 읽었다 (정리 글 기준)\n[ ] 7) 상품 조회는 상품명 + 역·랜드마크 이름을 함께 묻겠다고 정했다\n[ ] 8) 재고가 1~2개로 나오면 출발 직전에 다시 묻기로 했다\n[ ] 9) 주문·결제는 포켓CU 앱에서 한다는 것을 알고 있다\n[ ] 10) 가격·행사 조건은 결제 전에 앱이나 매장에서 한 번 더 확인하기로 했다\n\n[서비스별 연결 순서]\n- 챗GPT: 사이드바 플러그인 → '포켓CU' 검색·설치 → \"광화문역 근처 CU에 머랭롤 있어?\" → 답이 웹 검색 같으면 ＋ 버튼으로 직접 지정\n- 클로드: claude.ai 맞춤설정 → 커넥터 → 디렉터리에서 '포켓CU' Connect → 입력창 ＋ → Connectors 토글 켜기\n- 클로드 목록에 없으면 사용자 지정 커넥터 주소: https://mcp.bgfretail.com/mcp (브라우저로 열면 403 — 연결 전용이 정상)\n- 클로드 도구 4개: find_nearby_cu_stores(주변 점포) · search_products(상품 검색) · search_promotions(행사 검색) · search_store_stocks(점포별 재고) — 전부 읽기 전용·로그인 불필요\n- 카카오툴즈: 카카오톡 채팅 탭 ChatGPT → 카카오 도구에서 추가 (BGF 기준) · 12.28 확인 기준 OpenAI 도움말 목록엔 카카오맵·예약하기·선물하기·멜론만 → 순차 반영 대기\n\n[바로 쓰는 질문 5개]\n1) 광화문역 근처 CU에 머랭롤 있어?\n2) 점심으로 먹을 5000원대 도시락 추천해줘\n3) 요즘 인기 있는 디저트 뭐야?\n4) 할인하는 아이스크림 추천해줘\n5) 근처에 택배 보내는 CU 어디야?\n+ 체중 관리 중인데 점심 메뉴 조합 추천해줘 · ○○역 근처 CU에 택배 보낼 수 있어?\n\n[헛걸음을 줄이는 4줄 규칙]\n- 재고가 1~2개만 보이면 출발 직전에 다시 묻고, 포켓CU 앱에서 픽업 주문이 되는지 먼저 확인\n- 위치가 안 나오면 상품명은 그대로 두고 위치만 '서울역 근처로' 바꿔 이어 묻기\n- 답이 웹 검색처럼 나오면 ＋ 버튼(챗GPT)·Connectors 토글(클로드)로 포켓CU를 직접 지정\n- 가격·행사 조건은 결제 전에 포켓CU 앱이나 매장에서 한 번 더 확인\n\n[안 보일 때 해결표 — 다섯 가지]\n- 플러그인 메뉴에 포켓CU가 없음 → 요금제·지역·워크스페이스·역할에 따라 다름 → 계정 확인 후 클로드·카카오툴즈로 먼저\n- 무료 계정인데 패널이 안 뜸 → Free·Go는 디렉터리·추천으로 찾아보기만 가능 → 텍스트 답변으로도 시도\n- 클로드 모바일에서 커넥터 추가 메뉴가 없음 → PC·웹에서 먼저 연결 → 같은 계정 모바일 앱에 따라옴\n- 카카오 도구에 포켓CU가 없음 → OpenAI 목록엔 아직 4종만 → 챗GPT·클로드로 먼저, 순차 반영 대기\n- 디렉터리가 안 바뀜 → ChatGPT·Codex 디렉터리 반영 최대 6시간 → 시간을 두고 다시 확인\n\n[편의점 3사 비교]\n- CU: 상품·행사·점포·재고 4가지 모두 (챗GPT·클로드·카카오툴즈) · 점포별 재고 대화창에서 조회 가능 · 12월부터 운영\n- GS25·GS더프레시: 상품 정보·1+1 행사·상세 링크(챗GPT 전용 플러그인, 9월 1일 출시) · 점포별 재고는 아직 없음('향후' 계획)\n- 세븐일레븐·이마트24: 공개된 AI 플랫폼 연동 발표 확인되지 않음\n- 머랭롤: 피스타치오 12.17 출시 · 라즈베리요거트 12.23 출시 · 각 4,900원 · CU 점포 1만 8,700여 개(2025년 말 1만 8,711개)\n\n[쓰기 전에 알면 좋은 것 — 함정 6가지]\n- 조회까지: 주문·결제·예약은 대화창에서 안 됨\n- 재고는 예약 아님: 조회 시점 기준 — 가는 사이 팔릴 수 있음\n- 검색 제외(안내문 기준): 술·담배·복권·상품권·건강기능식품\n- 별도 이용료 없음 · 대화 횟수는 평소 요금제 한도 안에서 셈\n- 연결 화면에 대화·메모리 공유 안내가 뜸(정리 글 기준) — 사적인 대화가 많다면 확인\n- 국내 CU 점포 대상 · AI가 도구를 안 부르고 웹 검색으로 답할 수 있음\n\n[복붙 프롬프트 4종]\n① 오늘 내 동네 CU 재고 조회\n[역 이름] 근처 CU에 [상품명] 있어?\n[역 이름]에서 걸어갈 수 있는 CU 중에서 [상품명] 재고가 있는 곳만 골라서 점포명·거리·재고 수량을 표로 보여줘. 재고가 1~2개면 '출발 전 재확인 필요'라고 표시해 줘.\n\n② 예산·취향으로 상품 고르기\n예산 [금액]원 이하로 CU에서 살 수 있는 [도시락/디저트/음료]를 3개 추천해줘. 조건: [단백질 20g 이상 / 당류 낮은 것 / 따뜻한 것]. 가격·행사 여부(1+1·2+1·증정)를 함께 적고, 행사는 '앱에서 최종 확인 필요'라고 표시해 줘.\n\n③ 헛걸음 방지 점검표 만들기\n내가 [날짜·시간]에 [역 이름] 근처 CU에서 [상품명]을 사러 갈 계획이야. ① 지금 재고가 있는 인근 CU 3곳(거리 순) ② 각 점포의 재고 수량과 '다시 확인할 시각' ③ 재고가 없을 때 대안 상품 2개 ④ 포켓CU 앱에서 픽업 주문이 되는지 확인해야 할 항목 — 표로 정리해 줘. 정보가 없는 칸은 '확인 필요'로 비워 둬.\n\n④ 점포별 생활 서비스 찾기\n[역 이름] 근처에서 CU [택배 접수 / ATM / 카페 / 즉석조리]가 되는 점포를 찾아줘. 점포명·주소·영업시간·가능한 서비스를 표로 보여주고, 확실하지 않은 정보는 '확인 필요'로 표시해 줘.\n\n[FAQ 5개]\nQ. 무료 챗GPT나 무료 클로드로도 되나요? — 챗GPT는 플러그인 디렉터리가 전 요금제(무료·Go 포함)에 열려 있지만 개별 플러그인은 요금제·지역·워크스페이스에 따라 다르고 무료·Go는 확장 패널 불가. 클로드는 디렉터리 커넥터 전 플랜, 무료는 사용자 지정 커넥터 1개까지.\nQ. 대화창에서 바로 주문·결제까지 되나요? — 안 됩니다. 추천과 재고·행사 조회까지, 상품을 누르면 포켓CU 앱 상품 검색 화면으로 넘어갑니다.\nQ. 포켓CU 앱 재고조회와 뭐가 다른가요? — 데이터는 같고, 앱은 픽업·배달 주문까지, AI 대화창은 말로 조건을 걸어 후보를 빠르게 추리는 단계에 강합니다.\nQ. 내 동네 CU가 안 나오거나 웹 검색 같은 답이 나와요 — 위치는 동네 이름보다 역·랜드마크로, 답이 이상하면 ＋ 버튼으로 포켓CU를 직접 지정.\nQ. 연결하면 대화 내용이 다 넘어가나요? — 연결 화면에 관련 대화·메모리가 공유될 수 있다는 안내가 뜬다고 합니다(정리 글 기준). 도구 자체는 읽기 전용 4개.\n\n[빈칸 채우기 지시문]\n내가 찾는 상품: {{product}}\n- 가까운 역·랜드마크: {{station}}\n- 쓰는 AI 서비스: {{service}}\n- 내가 쓰는 서비스({{service}})에서 '포켓CU'를 붙이면 CU의 상품·행사·점포·재고를 대화로 조회할 수 있음 — 챗GPT는 플러그인, 클로드는 커넥터, 카카오톡은 카카오 도구(목록엔 아직 없을 수 있음)\n- 질문은 '[역·랜드마크] 근처 CU에 [상품] 있어?'처럼 상품({{product}})+장소({{station}})를 함께\n- 재고가 1~2개면 출발 직전에 다시 묻고 포켓CU 앱 픽업 주문 먼저 확인\n- 대화창은 조회까지 — 주문·결제는 포켓CU 앱에서 · 재고는 조회 시점 기준이라 예약 아님\n- 답이 웹 검색 같으면 ＋ 버튼으로 포켓CU를 직접 지정\n- 클로드 목록에 없으면 사용자 지정 커넥터 주소 https://mcp.bgfretail.com/mcp\n※ 공개 자료(2026-12-28) 기준 · 메뉴·요금제 조건은 달라질 수 있음.",
        },
        builder: {
          title: "상품·역·쓰는 AI 3칸이면 오늘 재고를 묻는 문장이 나와요",
          fields: [
            {
              key: "product",
              label: "찾는 상품",
              placeholder: "예: 머랭롤",
              fallback: "머랭롤",
              examples: [
                "머랭롤",
                "5000원대 도시락",
                "할인 아이스크림",
              ],
            },
            {
              key: "station",
              label: "가까운 역·랜드마크",
              placeholder: "예: 광화문역",
              fallback: "광화문역",
              examples: [
                "광화문역",
                "서울역",
                "강남역",
              ],
            },
            {
              key: "service",
              label: "쓰는 AI 서비스",
              placeholder: "예: 챗GPT",
              fallback: "챗GPT",
              examples: [
                "챗GPT",
                "클로드",
                "카카오툴즈",
                "아직 안 정함",
              ],
            },
          ],
        },
        links: [
          {
            label: "릴스 보기",
            href: "https://www.instagram.com/reel/DhgBkiHvM44/",
            primary: true,
          },
          {
            label: "ChatGPT 열기",
            href: "https://chatgpt.com/",
          },
        ],
      },

    {
        id: "kakaohearts",
        kind: "reel",
        cat: "ai",
        date: "2026-12-29",
        isNew: true,
        title: "카카오 하츠 부르는법 — 카톡에서 두 손가락으로 밀면 어디까지 해줄까",
        sub: "카카오톡 AI 에이전트 하츠(Hearts) 12.29 CBT 시작 · 부르는법 5단계 · 기능 7묶음 · 되돌리기 어려운 일은 확인 · 카나나·톡톡박사 차이 · 함정 6가지",
        thumb: "assets/thumbs/reel-kakaohearts.jpg",
        summary: [
          "12월 29일 오후 카카오가 카카오톡 기반 개인용 AI 에이전트 '하츠(Hearts)'의 비공개 베타(CBT)를 시작했습니다. 선정된 소수에게 순차 공개하고 정식 출시는 2027년 상반기 목표이며, 하츠는 10월 공개한 '카나나 스페이스'의 새 이름입니다.",
          "별도 앱 없이 카카오톡 화면에서 두 손가락으로 밀면 캐릭터 '죠르디'가 나타납니다. 사전 신청은 hearts.kakao.com, 선정 안내는 'Kanana Tips' 채널 메시지의 '시작하기'로 받습니다. 지금은 CBT 테스터만 쓸 수 있고 사전신청만으로 확정되지는 않습니다.",
          "메시지·일정·선물·카카오페이 송금·설정 변경을 말로 맡기고 기반은 카나나-오입니다. 전송·읽음 처리·보이스톡·송금처럼 되돌리기 어려운 일은 확인을 거치고, 정부 '모두의 AI'의 톡톡박사는 별개 서비스입니다.",
        ],
        copy: {
          label: "부르는법 5단계 체크리스트 10줄 + 첫 요청 문구 5개 + 안 뜰 때 확인표 + 톡톡박사·카나나 구분표 + 복붙 프롬프트 4종",
          text: "# 카카오 하츠 부르는법 키트 — 카톡에서 두 손가락으로 불러 첫 요청까지\n\n영상에서는 12월 29일 오후 CBT 시작, 부르는법 5단계, 기능 7묶음, 되돌리기 어려운 일은 확인, 카나나·톡톡박사와의 차이, 함정 여섯 가지만 짚었습니다. 이 문서는 **내 카톡에 하츠가 뜨기 전에 해 둘 것, 뜬 뒤 첫 요청을 넣는 문장, 안 될 때 어디서 막혔는지 찾는 표**를 담은 실행 자료입니다. 위에서부터 순서대로 보면 됩니다.\n\n기준일 2026-12-29 · 근거: 카카오 하츠 공식 페이지(hearts.kakao.com)와 FAQ · 연합뉴스(12-29 11:48 속보·18:12 종합) · 뉴스1(12-29 18:06) · 조선비즈(12-29 13:21) · 아이뉴스24(12-29 18:46) · 아시아경제(12-29 10:24) · SBS Biz(12-29 14:28) · 비즈니스포스트(12-29 15:13) · 카카오 테크 블로그 · THE SHIFT(12-13) · 뉴시스(12-21). **CBT 테스터가 아니라서 직접 써 본 후기가 아니라 공개 페이지·보도 기준**이며, CBT 기간에는 기능과 화면이 바뀔 수 있습니다.\n\n---\n\n## 1. 30초 자가진단 — 내 카톡은 어느 경우인가\n\n| 내 화면 | 이유 | 지금 할 일 |\n| --- | --- | --- |\n| 두 손가락으로 밀어도 아무것도 안 뜬다 | 아직 CBT 테스터로 선정되지 않았거나 이용 설정 전 | hearts.kakao.com에서 사전 신청 → 'Kanana Tips' 채널 메시지의 '시작하기' 대기 |\n| 'Kanana Tips' 안내를 받았다 | 선정 안내는 이 채널 메시지로 순차 발송 (2026년 12월~) | 안내의 '시작하기'를 눌러 이용 설정 → 카톡 최신 버전 확인 |\n| 제스처가 자꾸 안 먹힌다 | 일부 화면에서는 실행이 제한되고, 체험 기간에 점진 확대 중 | **[설정] → [AI] → [톡 AI 에이전트] → [고정 버튼으로 실행]**, 또는 카톡 최신 버전 업데이트 |\n| 태블릿·서브 기기에서 안 된다 | 카톡 최신 버전 스마트폰 기준, 태블릿·서브디바이스 등 일부 기기 제한 | 스마트폰 본기기에서 다시 확인 |\n| '톡톡박사'와 헷갈린다 | 톡톡박사는 정부 '모두의 AI' 공공 특화 서비스로 하츠와 별개 | 구분표(6번) 확인 |\n| 요금이 궁금하다 | 12월 29일 기준 공식 페이지에 요금 안내 없음 | 유료 전환 여부는 정식 출시 전 공개 사항 — 공식 공지 대기 |\n| 사전 신청 화면이 안 열린다 | PC에서 hearts.kakao.com을 열면 QR 코드가 뜸 | 휴대폰 카메라로 QR을 찍어 휴대폰에서 이어 가기 |\n\n### 세 줄 요약\n\n1. **지금은 테스터만**: 12월 29일 오후부터 카카오톡 기반 개인용 AI 에이전트 **'하츠(Hearts)'**의 비공개 베타 테스트(CBT)가 시작됐습니다. 선정된 소수 이용자부터 순차 공개, **정식 출시는 2027년 상반기 목표**입니다. 사전신청만으로 이용이 확정되지 않고, 신청하지 않은 분도 선정될 수 있습니다.\n2. **부르는 곳은 카톡 안**: 별도 앱 없이 카카오톡 화면에서 **두 손가락으로 밀면** 캐릭터 **죠르디**가 나타납니다. 메시지 요약·전송, 대화 검색, 일정, 선물 추천, 카카오페이 송금, 설정 변경을 말이나 글로 맡깁니다. 기반은 카카오 자체 옴니모달 모델 **'카나나-오'**입니다.\n3. **되돌리기 어려운 일은 확인을 거침**: 메시지 전송·**읽음 처리**·보이스톡 걸기·송금하기는 반드시 이용자 사전 확인을 거칩니다. 분석에 사용된 카톡 대화는 처리 완료 즉시 삭제된다고 공식 페이지가 안내합니다.\n\n---\n\n## 2. 부르는법 5단계 체크리스트 10줄\n\n[ ] 1) 스마트폰에서 **hearts.kakao.com**을 열고 '사전 신청하기'를 눌렀다 (PC에서는 QR 코드가 뜨니 휴대폰 카메라로 찍어 이어 가기)\n[ ] 2) 카카오톡을 **최신 버전**으로 업데이트했다 (태블릿·서브 기기 등 일부 환경은 이용 제한)\n[ ] 3) **'Kanana Tips' 채널**을 추가해 두고, 선정 안내 메시지를 기다렸다 (안내 시점은 사람마다 다름)\n[ ] 4) 안내 메시지의 **'시작하기'** 버튼을 눌러 이용 설정을 마쳤다 (카톡 업데이트가 필요하면 먼저 업데이트)\n[ ] 5) 친구 탭·채팅방 같은 화면에서 **두 손가락을 대고 가볍게 밀어** 하츠를 불렀다 (일부 화면은 제한)\n[ ] 6) 화면에 나타난 **죠르디**에게 음성이나 텍스트로 첫 요청을 보냈다\n[ ] 7) 제스처가 불편하면 **[설정] → [AI] → [톡 AI 에이전트] → [Hearts 채팅/에이전트 관리] → [에이전트 관리] → [고정 버튼으로 실행]**으로 바꿨다\n[ ] 8) 고정 버튼으로 바꾸면 두 손가락 제스처에는 반응하지 않는다는 점을 확인했다\n[ ] 9) 메시지 전송·**읽음 처리**·보이스톡·송금은 **확인 창에서 받는 사람과 금액을 다시 확인**하기로 했다\n[ ] 10) 카톡 밖 서비스 연결은 **하츠가 먼저 물어보고 내가 직접 연결**한다는 점, 연결을 끊으면 사용한 정보도 삭제된다는 점을 확인했다\n\n> **안내를 못 받았을 때.** 하츠는 정식 오픈 전까지 테스터로 선정된 이용자들에 한해 순차적으로 열립니다. 사전신청하지 않은 분도 선정될 수 있고, 반대로 사전신청만으로 이용이 확정되지는 않습니다. 선정 안내가 오기 전에는 제스처를 아무리 해도 실행되지 않는 게 정상입니다.\n\n---\n\n## 3. 지금 사전 신청·선정 안내 확인표\n\n| 단계 | 어디서 | 무엇을 | 시점 |\n| --- | --- | --- | --- |\n| 사전 신청 | hearts.kakao.com (PC는 QR) | '사전 신청하기' | 12월 29일 저녁 기준 페이지 열려 있음 |\n| 선정 안내 | 카카오톡 'Kanana Tips' 채널 메시지 | 선정 결과·'시작하기' 버튼 | 2026년 12월부터 순차 · 대상자별 시점 차이 |\n| 이용 설정 | 안내 메시지 '시작하기' | 카톡 최신 버전 확인 후 설정 | 안내를 받은 뒤 |\n| 첫 호출 | 친구 탭·채팅방 등 카톡 화면 | 두 손가락으로 밀기 → 죠르디 | 설정을 마친 뒤 |\n| 버튼 호출로 변경 | 설정 → AI → 톡 AI 에이전트 → 에이전트 관리 | '고정 버튼으로 실행' | 언제든 |\n| 정식 출시 | — | 전 이용자 대상 | 2027년 상반기 목표 |\n\n- 사전 신청은 10월 13일 '이프 카카오 26' 공개와 함께 카나나 스페이스 사이트에서 시작됐고, 이후 hearts.kakao.com으로 이어졌습니다(예전 space.kakao.com도 하츠 페이지로 연결).\n- 12월 21일 카카오가 공식 인스타그램 등으로 '하츠' 사전 신청을 다시 안내했습니다(뉴시스 12-21).\n- 카카오 관계자 설명: \"사전에 하츠(옛 카나나 스페이스)의 CBT를 신청한 이용자 가운데 소수를 대상으로 테스트\"(아시아경제 12-29).\n\n---\n\n## 4. 첫 요청 문구 5개 — 공식 예시 그대로\n\n공식 페이지와 카카오 설명에 나온 예시 문구입니다. 말로 하거나 글로 쳐도 됩니다. 첫 요청은 **되돌리기 쉬운 것**부터 해 보는 게 안전합니다.\n\n1. **\"엄마한테 오늘 좀 늦는다고 보내 줘\"** — 답장 작성부터 전송까지. 전송 전 확인 창이 뜨니 받는 사람·문구를 다시 확인\n2. **\"라연이 채팅방 열어줘\"** — 이름이 정확하지 않아도 찾아서 대화방을 열어 줌. \"기억나는 단어로 지난 대화 검색\"도 같이\n3. **\"다가오는 일정 알려줘\"** — 다가오는 일정 브리핑. 새 약속은 말로 캘린더에 등록\n4. **\"춘식이 생일 선물 보내줘\"** — 어울리는 선물 추천 → 메시지 카드와 함께 발송 → 선물함 관리\n5. **\"복심이한테 3만원 보내 줘\"** — 카카오페이 송금. 송금 전 확인 창에서 받는 사람·금액 다시 확인 (모임 경비는 한 번에 보내기)\n\n그 밖에 말로 시키는 일: **\"카카오톡 알림 꺼 줘\"** · 글자 크기 변경 · 카카오페이 혜택 조회 · 톡클라우드 파일 검색 · 읽지 않은 메시지 요약.\n\n> **처음 며칠은 이렇게 쓰세요.** ① 일정 브리핑·대화방 열기처럼 되돌리기 쉬운 요청부터 → ② 내가 확인할 수 있는 짧은 답장으로 → ③ 송금·선물은 확인 창을 천천히 읽고. 되돌릴 수 없는 작업은 전부 확인 창을 거치니, 확인 창에서 받는 사람·금액·문구를 눈으로 한 번 더 보면 됩니다.\n\n---\n\n## 5. 안 뜰 때 확인표 — 일곱 가지\n\n| 증상 | 원인 (공개 자료 기준) | 해결 |\n| --- | --- | --- |\n| 제스처를 해도 아무 반응 없음 | CBT 테스터로 선정되지 않았거나 '시작하기' 설정 전 | 'Kanana Tips' 채널 메시지 확인 → '시작하기'로 설정 |\n| 설정은 했는데 제스처가 안 됨 | 일부 화면에서는 실행이 제한 · 체험 기간 점진 확대 | 다른 화면(친구 탭·채팅방)에서 시도 → 고정 버튼으로 변경 |\n| 고정 버튼으로 바꿨더니 제스처가 안 됨 | 고정 버튼 모드에서는 제스처에 반응하지 않는 게 정상 | 고정 버튼을 눌러 호출 |\n| 카톡 메뉴에 [AI]가 안 보임 | 카톡이 최신 버전이 아님 | 카카오톡 업데이트 후 다시 확인 |\n| 태블릿·서브 기기에서 안 됨 | 카톡 최신 버전 스마트폰 기준 · 일부 기기·환경 제한 | 스마트폰 본기기에서 확인 |\n| 사전 신청 페이지가 PC에서 QR만 뜸 | PC에서는 QR 코드로 휴대폰과 이어 가는 방식 | 휴대폰 카메라로 QR 촬영 |\n| 톡톡박사와 헷갈림 | 톡톡박사는 '모두의 AI' 공공 특화 서비스로 별개 | 아래 6번 구분표 확인 |\n\n---\n\n## 6. 톡톡박사·카나나 구분표\n\n| 이름 | 정체 | 12월 29일 상태 |\n| --- | --- | --- |\n| **하츠(Hearts)** | 카카오톡 기반 개인용 AI 에이전트 — 메시지·일정·선물·송금·설정 | **12월 29일 CBT 시작** · 2027년 상반기 정식 출시 목표 |\n| 카나나 스페이스 | 하츠의 이전 이름 — 10월 13일 if(kakao)26 공개(당시 캐릭터 라이언) | CBT 앞두고 '하츠'로 이름·캐릭터(죠르디) 변경 |\n| 카나나 인 카카오톡 | 기존 카카오 AI 서비스 | 하츠에 **단계적 통합 예정** |\n| 톡톡박사 | 정부 '모두의 AI' 카카오 컨소시엄 — 공공 특화 AI 에이전트 | 12월 15일 출시 · **하츠와 별개로 운영** |\n| 카나나-오(Kanana-o) | 카카오 자체 옴니모달 모델 — 문자·음성 함께 이해, 한국어 추론 특화 | 하츠의 기반 모델 |\n\n- **하츠 vs 카나나 스페이스** — 같은 서비스의 이름 변경입니다. 10월 공개 당시 라이언이던 캐릭터도 CBT 시점에는 죠르디로 바뀌었습니다(공식 페이지·연합뉴스·아이뉴스24 표기 '죠르디', 조선비즈는 '조르디').\n- **하츠 vs 톡톡박사** — 톡톡박사는 정부 대국민 AI 사업 '모두의 AI'에서 12월 15일 나온 공공 특화 서비스, 하츠는 카카오톡 기능을 AI로 연결해 편의성을 높이는 개인 비서입니다. 카카오는 둘을 별개로 운영한다고 밝혔습니다(연합뉴스·조선비즈·비즈니스포스트).\n- **하츠 vs 카나나 인 카카오톡** — 원래 따로 있던 카카오 AI 서비스였고, 하츠에 단계적으로 합칠 계획입니다.\n- **경쟁 구도** — 오픈AI '닷츠', 메타 '뮤즈', 구글 '제미나이 에이전트', 네이버 '버드' 등이 국내 AI 비서 시장에 들어와 있습니다(아이뉴스24). 카카오는 '톡 안에서 끝낸다'는 점을 앞세웁니다. 국내 카카오톡 이용자는 5,000만 명입니다.\n\n---\n\n## 7. 하츠가 하는 일 / 안 하는 일\n\n| 구분 | 내용 |\n| --- | --- |\n| 하는 일 (7묶음) | 메시지 요약·작성·전송 · 친구·지난 대화 검색 · 일정 브리핑·등록 · 선물 추천·발송·선물함 · 카카오페이 송금·혜택·모임 경비 · 카톡 설정 변경(알림·글자 크기) · 톡클라우드 파일 검색 |\n| 실행 전 확인 | 메시지 전송 · **메시지 읽음 처리** · 보이스톡 걸기(발신) · 송금하기 — 되돌리기 어려운 작업은 반드시 확인 |\n| 개인정보 | 암호화 저장 · 분석에 사용된 카카오톡 대화는 처리 완료 즉시 삭제 |\n| 외부 서비스 | 카톡 밖 서비스는 하츠가 먼저 묻고 이용자가 직접 연결 · 연결을 끊으면 사용한 정보도 삭제 |\n| 이용 대상 | CBT 테스터로 선정된 이용자부터 순차 — 사전신청만으로 확정 아님 |\n| 이용 기기 | 카카오톡 최신 버전 스마트폰 — 태블릿·서브 기기 등 일부 제한 |\n| 실행 화면 | 친구 탭·채팅방 등 많은 화면 — 일부 화면 제한, 체험 기간 점진 확대 |\n| 요금 | 공식 페이지에 요금 안내 없음 (12월 29일 기준) |\n| 예고된 기능 | 이르면 2027년 1월 초 '브라우저 유즈' 시범(카톡 실험실) · 2027년 상반기 브라우저 유즈·AI 전화 추가 · 먼저 제안하는 기능 · 카나나 인 카카오톡 통합 |\n\n---\n\n## 8. 복붙 프롬프트 4종 — 하츠에게 시키는 요청 틀\n\n대괄호를 내 상황으로 바꿔 그대로 말하거나 붙여 넣으면 됩니다. (CBT 기간에는 인식 범위가 달라질 수 있으니, 안 되면 짧게 나눠서 요청하세요.)\n\n① **아침 일정 브리핑**\n\"[오늘 날짜] 일정 중 오전 것만 시간 순으로 알려줘. 장소가 있는 일정은 출발 시간까지 같이 알려 줘.\"\n\n② **답장 초안 세 가지**\n\"[상대 이름]한테 '[용건]'이라고 답장해야 해. 정중한 버전·짧은 버전·친근한 버전 3개로 써 줘. 보내기 전에 나한테 보여 줘.\"\n\n③ **대화 찾기**\n\"[지난달]에 [키워드] 얘기했던 대화방 찾아서 열어 줘. 없으면 비슷한 단어로 한 번 더 찾아 줘.\"\n\n④ **모임 경비 정리**\n\"[모임 이름]에서 [인원]명이 [금액]원을 나눠 내야 해. 1인당 얼마인지 계산하고, [이름]에게 그 금액을 보내기 전에 확인해 줘.\"\n\n> **확인 창 습관.** ②·④처럼 전송·송금이 섞인 요청은 마지막에 \"보내기 전에 나한테 확인해 줘\"를 붙이세요. 그래도 실제 실행은 확인 창에서 한 번 더 멈춥니다.\n\n---\n\n## 9. FAQ 5개\n\n**Q. 오늘부터 아무나 쓸 수 있나요?**\n아닙니다. 12월 29일 오후부터 시작된 건 비공개 베타 테스트(CBT)입니다. 선정된 소수 이용자부터 순차적으로 열리고, 정식 출시는 2027년 상반기 목표입니다. 사전신청만으로 이용이 확정되지 않고, 신청하지 않은 분도 선정될 수 있습니다.\n\n**Q. 사전신청은 어디서 하고, 선정은 어떻게 안내되나요?**\n스마트폰에서 hearts.kakao.com에 들어가 '사전 신청하기'를 누르면 됩니다. PC에서는 QR 코드가 뜹니다. 선정되면 2026년 12월부터 'Kanana Tips' 채널 메시지로 안내가 오고, 안내 메시지의 '시작하기'를 누르면 이용 설정으로 넘어갑니다. 안내 시점은 사람마다 다릅니다.\n\n**Q. 두 손가락으로 밀어도 안 뜨고, 제스처가 불편해요.**\n아직 테스터 선정 안내를 받지 못했거나, 이용 설정 전이거나, 실행이 제한된 화면·기기일 수 있습니다. 'Kanana Tips' 안내의 '시작하기'로 설정을 마쳤는지, 카톡이 최신 버전인지 확인하세요. 버튼으로 부르고 싶다면 [설정] → [AI] → [톡 AI 에이전트] → [Hearts 채팅/에이전트 관리] → [에이전트 관리]에서 [고정 버튼으로 실행]으로 바꾸면 됩니다.\n\n**Q. 톡톡박사·카나나와 뭐가 다른가요?**\n하츠는 카카오톡 안에서 메시지·일정·선물·송금·설정 변경을 맡기는 개인용 AI 에이전트입니다. 톡톡박사는 정부 '모두의 AI' 사업으로 12월 15일 출시된 공공 특화 서비스로 하츠와 별개이고, '카나나 스페이스'는 하츠의 이전 이름, '카나나 인 카카오톡'은 하츠에 단계적으로 통합될 예정입니다.\n\n**Q. 송금하거나 메시지를 보내면 바로 나가나요?**\n아닙니다. 메시지 전송·읽음 처리·보이스톡 걸기·송금하기처럼 되돌리기 어려운 작업은 반드시 이용자 사전 확인을 거칩니다. 확인 창에서 받는 사람·금액·문구를 다시 보고 승인하세요. 분석에 사용된 카톡 대화는 처리 완료 즉시 삭제되고, 카톡 밖 서비스 연결은 하츠가 먼저 물어본 뒤 이용자가 직접 연결합니다.\n\n---\n\n## 10. DM 회신 첫 문구 · 출처\n\n**회신 첫 문구(복사용)**\n\"안녕하세요! 요청하신 카카오 하츠 부르는법 키트 보내드려요 🙌 ① 부르는법 5단계 체크리스트 ② 첫 요청 문구 5개 ③ 안 뜰 때 확인표 ④ 톡톡박사·카나나 구분표 ⑤ 복붙 프롬프트 4종 ⑥ FAQ가 들어 있어요. 지금은 CBT 테스터만 쓸 수 있고, 사전 신청은 hearts.kakao.com에서 받고 있어요. 안내는 'Kanana Tips' 채널 메시지로 순차 발송됩니다!\"\n\n**출처**: 카카오 하츠 공식 페이지(hearts.kakao.com)·FAQ · 연합뉴스(2026-12-29 11:48·18:12) · 뉴스1(12-29 18:06) · 조선비즈(12-29 13:21) · 아이뉴스24(12-29 18:46) · 아시아경제(12-29 10:24) · SBS Biz(12-29 14:28) · 비즈니스포스트(12-29 15:13) · 뉴시스(12-21) · THE SHIFT(12-13) · 카카오 테크 블로그.\n**기준일 2026-12-29** · 공개 페이지·보도 기준이며 직접 사용 후기가 아닙니다. CBT 기간에는 기능·화면·일정이 바뀔 수 있고, 요금·유료 전환 여부는 아직 공식 안내가 없습니다.\n\n[빈칸 채우기 지시문]\n자주 연락하는 사람: {{contact}}\n- 맡기고 싶은 일: {{task}}\n- 쓰는 폰·기기: {{phone}}\n- 카카오 하츠는 카카오톡 화면에서 두 손가락으로 밀어 부르는 개인용 AI 에이전트 — 12.29 오후부터 CBT, 정식 출시는 2027년 상반기 목표\n- 사전 신청은 hearts.kakao.com → '사전 신청하기' (PC는 QR 코드) → 'Kanana Tips' 채널 메시지의 '시작하기'로 이용 설정\n- 제스처가 안 되면 [설정] → [AI] → [톡 AI 에이전트] → [고정 버튼으로 실행] (고정 버튼 모드에서는 제스처 미반응)\n- 첫 요청 예: {{contact}}한테 \"{{task}}\" 요청해 보기 · 전송·읽음 처리·보이스톡·송금은 확인 창을 거침\n- 지금은 CBT 테스터만 · 사전신청만으로 확정 아님 · 태블릿·서브 기기·일부 화면은 제한될 수 있음\n- 쓰는 기기({{phone}})가 태블릿·서브 기기면 스마트폰 본기기에서 다시 확인\n※ 공개 페이지·보도 기준(2026-12-29) · CBT 기간에는 기능·화면이 바뀔 수 있음.",
        },
        builder: {
          title: "상대 이름·맡길 일·쓰는 기기 3칸이면 오늘 첫 요청 문장이 나와요",
          fields: [
            {
              key: "contact",
              label: "자주 연락하는 사람",
              placeholder: "예: 엄마",
              fallback: "엄마",
              examples: [
                "엄마",
                "라연",
                "복심",
              ],
            },
            {
              key: "task",
              label: "맡기고 싶은 일",
              placeholder: "예: 오늘 좀 늦는다고 답장",
              fallback: "오늘 좀 늦는다고 답장",
              examples: [
                "오늘 좀 늦는다고 답장",
                "다가오는 일정 알려줘",
                "3만원 보내기",
              ],
            },
            {
              key: "phone",
              label: "쓰는 기기",
              placeholder: "예: 최신 버전 스마트폰",
              fallback: "최신 버전 스마트폰",
              examples: [
                "최신 버전 스마트폰",
                "태블릿",
                "잘 모름",
              ],
            },
          ],
        },
        links: [
          {
            label: "릴스 보기",
            href: "https://www.instagram.com/reel/DhinJWZhSPa/",
            primary: true,
          },
          {
            label: "하츠 사전 신청",
            href: "https://hearts.kakao.com/",
          },
        ],
      },

    {
        id: "frontierai",
        kind: "reel",
        cat: "ai",
        date: "2026-12-30",
        isNew: true,
        title: "프론티어 AI 뜻 — 정부가 9조원 걸고 만드는 '최상위 AI', 독파모와 뭐가 다를까",
        sub: "프론티어AI 사업 12.30 의결 · 정부 4조6,450억 + 민간 출자 · 공모 12.31~3.30 · 1.7 설명회 · 2조 파라미터 · 독파모와 차이 · 출자 조건 · 대학·스타트업 참여법",
        thumb: "assets/thumbs/reel-frontierai.jpg",
        summary: [
          "12월 30일 제17회 과학기술관계장관회의에서 「프론티어AI 사업 추진계획(안)」이 의결됐습니다. 정부가 2027년 4조6,450억원을 출자하고 민간 출자를 더해 9조원 이상을 투입, 2027년 7월 민관 합작 '프론티어 AI 기업' 출범이 목표입니다.",
          "프론티어(frontier)는 '최전선'이라는 뜻으로, 단기에는 글로벌 최상위 오픈 모델과 대등, 중장기에는 오픈·클로즈드 최상위 모델 추격을 노립니다. 독파모는 산업·공공 현장과 경량·특화 모델로 역할을 나눴고, 3차 평가 통과 2팀은 팀당 GPU 2,000장을 받습니다.",
          "공모는 12월 31일~2027년 3월 30일, 사업설명회는 1월 7일 오후 2시 서울 종로입니다. 주관은 기업이지만 대학·정부출연연구기관이 협력 기관으로 참여할 수 있고, 스타트업은 4월 경량·특화 트랙(2팀·GPU 500장)이 문입니다.",
        ],
        copy: {
          label: "핵심 숫자 한 표 + 공모 준비 타임라인 + 컨소시엄 체크리스트 10줄 + 1.7 설명회 질문 7개 + 확정 vs 미확정 + 복붙 템플릿 4종",
          text: "# 프론티어 AI 참여 준비 키트 — 공모 12.31 시작, 컨소시엄·대학·스타트업이 챙길 것\n\n영상에서는 12.30 의결, 정부 4조6,450억 출자, 2조 파라미터, 공모 12.31~3.30, 1.7 설명회, 독파모와의 차이, 출자 조건, 4월 스타트업 트랙을 짚었습니다. 이 문서는 **공고문을 열기 전에 준비해 둘 것, 1월 7일 설명회에서 물어볼 질문, 협력 기관 제안 문장**을 담은 실행 자료입니다. 위에서부터 순서대로 보면 됩니다.\n\n기준일 2026-12-30 · 근거: 과학기술정보통신부 보도참고·보도자료(12.30 16:00) · 「프론티어AI 사업 추진계획(안)」(제17회 과학기술관계장관회의 제1호 안건, msit.go.kr 게시 원문) · 연합뉴스·디지털타임스·ZDNet·파이낸셜뉴스·AI투데이(12.30). **공고 전 계획안·보도 기준**이며, 최종 조건은 12.31 공모 공고문(과기정통부·NIPA)과 1.7 설명회 안내를 확인해야 합니다.\n\n---\n\n## 1. 30초 자가진단 — 나는 어느 경우인가\n\n| 내 상황 | 지금 할 일 | 기한 |\n| --- | --- | --- |\n| 대학생·연구실 | 소속 연구실·교수님께 프론티어 AI 공모 공유 → 협력 기관 참여 가능성 문의 | 1.7 설명회 전 |\n| 스타트업·중소기업 | 4월 경량·특화 모델 트랙(2팀·GPU 500장) 일정 확인 · GPU·데이터 보유분 정리 | 4월 공모 전 |\n| 기업 컨소시엄 담당 | 공고문 요구사항 5가지 체크리스트 준비 · 1.7 설명회 참석 | 12.31 공고 직후 |\n| 지켜보는 입장 | 2027.7 출범 · 첫 성과 2027년 말~2028년 상반기 일정만 캘린더에 | — |\n\n### 세 줄 요약\n\n1. **12월 30일 의결**: 정부가 2027년 4조6,450억원을 출자하고 민간 출자를 더해 9조원 이상을 투입하는 민관 합자 '프론티어 AI 기업'을 2027년 7월 출범시키는 계획이 제17회 과학기술관계장관회의에서 의결됐습니다.\n2. **역할 분담**: 독파모는 산업·공공 현장과 경량·특화 모델로, 프론티어 AI는 2조 파라미터 이상 최상위 모델 추격으로 역할을 나눴습니다.\n3. **공모**: 12월 31일~2027년 3월 30일, 1월 7일 오후 2시 서울 종로 사업설명회. 주관은 기업이지만 대학·정부출연연구기관이 협력 기관으로 참여할 수 있고, 스타트업은 4월 별도 트랙이 있습니다.\n\n---\n\n## 2. 핵심 숫자 한 표 (2026-12-30 기준)\n\n| 항목 | 숫자 | 비고 |\n| --- | --- | --- |\n| 정부 출자 (2027년) | **4조6,450억원** | 프론티어AI 4조6,250억 + AGI 관련 200억 |\n| 민관 합계 | **9조원 이상** | 대기업 주관 11조5,930억 / 스타트업 주관 9조2,700억 (파이낸셜뉴스 계산) |\n| 지분 구조 | 공공 30% 미만 · 민간 70% 초과 | 1대 주주는 공공 지분 상회, 공공은 지분 30% 내 CB 연계 인수 |\n| 일반 컨소시엄 민간 출자 | 2027년 4조6,450억 이상 · 2030년까지 6조9,680억 이상 | 현금 + 현물(컴퓨팅 인프라·IP·데이터), 법인·조직 양도·분할 인정 |\n| 중소·스타트업 주관 민간 출자 | 2027년 2조3,225억 이상 · 2030년까지 4조6,450억 이상 | 일반 컨소시엄의 절반 이상 |\n| 모델 규모 | 2027년부터 **2조 파라미터 이상** 착수 | 초기 목표 2조~4조 개, 궁극적으로 10조 개 도전 |\n| 컴퓨팅 요건 | **베라루빈 GPU 1만 장** 등 인프라 확보·운용 방안 | 컨소시엄 제출 요구사항 |\n| 평가 | **1,000점 만점 800점 이상**이면 적격 | 최고 득점자를 우선협상대상자로 선정, 재무 역량은 P/F |\n| 입찰보증금 | **100억원 규모** | 「프론티어AI 사업 추진계획(안)」 원문에 명시 |\n| 출범 목표 | **2027년 7월** | 신설 기업·기존 기업 모두 가능 |\n| 공모·설명회 | 2026.12.31~2027.3.30 · 2027.1.7 14:00 | 설명회: 서울 종로 센트로폴리스 3층 컨퍼런스룸 |\n| 2027년 GPU 배분 | 총 **3.3만 장** | 프론티어AI·독파모 1.3만 · 정부 AI 사업 1만 · 산업계·학계·연구계 1만 |\n\n*출처: 과학기술정보통신부 보도참고·추진계획(안)(12.30) · 연합뉴스·디지털타임스·ZDNet·파이낸셜뉴스·AI투데이(12.30) / 기준일 2026-12-30*\n\n---\n\n## 3. 공모 준비 타임라인\n\n| 시점 | 할 일 | 어디서 |\n| --- | --- | --- |\n| 12.31(목) | 공고문 열람 — 제출 서류·평가표·세부 조건 확인 | 과기정통부·정보통신산업진흥원(NIPA) 홈페이지 |\n| 1.7(목) 14:00 | 사업설명회 참석 — 아래 5번 질문 리스트 지참 | 센트로폴리스 3층 컨퍼런스룸(서울 종로) |\n| 1~3월 | 컨소시엄 구성 — 주관기업·협력기관 역할·출자서 정리 | — |\n| 3.30(화) | 공모 마감 | NIPA |\n| 4월 | 평가(1,000점 중 800점+)·우선협상·산업은행 출자 협상 / 스타트업 경량·특화 트랙 공모 | — |\n| 7월 | 프론티어 AI 기업 출범 목표 | — |\n\n---\n\n## 4. 컨소시엄 요구사항 체크리스트 10줄\n\n[ ] 1) 베라루빈 GPU 1만 장 등 2027년 프론티어AI 개발에 필요한 컴퓨팅 인프라 확보·운용 방안\n[ ] 2) 학습데이터 확보 경로와 저작권·개인정보 등 법적 이슈 대응 방안\n[ ] 3) 안전·윤리 관리 방안\n[ ] 4) 2027년부터 2조 파라미터 이상 모델 개발에 착수할 기술력·인력 확보 계획\n[ ] 5) 국내외 업계가 인정하는 핵심 인력 참여·확보 계획 (평가 비중 높음)\n[ ] 6) 자금 소요·조달 계획과 투자 유치 계획\n[ ] 7) 수익 확보 계획 (수익모델 적정성은 산업은행 출자 협상에서도 확인)\n[ ] 8) 공적 기여 계획 — 적기 개발, 기업·기술 보호, 국내 AI 생태계 기여(모델 공급·데이터 개방)\n[ ] 9) 지배구조 — 전체 이사의 30% 수준 공공 추천 이사, 정책 목표 사안은 정부 사전동의·특별결의(2/3) 수용\n[ ] 10) 해외 이전 제한 — 합병·본사·핵심기술 해외 이전 원칙 제한, 지분 매각·청산 정부 사전 동의 확인\n\n> **민간이 7조원을 출자하면** 공공은 2조8,600억원은 지분으로, 나머지 1조7,900억원은 전환사채(CB)로 연계 인수하는 구조입니다. 민간 출자액은 외부 평가기관 가치평가를 제시하고 정부가 제3 평가기관으로 검증합니다.\n\n---\n\n## 5. 1월 7일 사업설명회 질문 리스트 7개\n\n1. 일반 컨소시엄과 중소·스타트업 주관 컨소시엄의 평가 기준·가점 차이는 무엇인가요?\n2. 현물출자(컴퓨팅 인프라·IP·데이터) 가치평가는 어떤 기관이, 어떤 방식으로 하나요?\n3. 대학·정부출연연구기관이 협력 기관으로 참여할 때 출자 비율·지분·역할 요건이 있나요?\n4. 핵심 인력 참여·확보 계획은 어떤 증빙(재직·참여 확약서 등)으로 평가하나요?\n5. 공공 30% 미만·민간 70% 초과 지분 구조에서 전환사채(CB) 인수 조건은 어떻게 정해지나요?\n6. 2027년 7월 출범 전까지 GPU 1만 장 확보 시점·임대·구입 중 인정 기준이 있나요?\n7. 4월 경량·특화 모델 트랙(2팀·GPU 500장) 공모의 신청 자격과 일정은 어떻게 되나요?\n\n---\n\n## 6. 대학·연구실 참여 경로 정리표\n\n| 경로 | 내용 | 준비물 |\n| --- | --- | --- |\n| 협력 기관 참여 | 주관 기업 컨소시엄에 대학·정부출연연구기관이 협력 기관으로 참여 가능 | 연구실 실적·데이터·인력 요약 1장 |\n| 핵심 인력 | 국내외 업계가 인정하는 핵심 인력 참여·확보 계획이 평가 비중 높음 | 대표 논문·모델·프로젝트 3개 |\n| 데이터·모델 | 학습데이터 확보 경로, 모델 개발 역량 제안 | 데이터 목록·라이선스 정리 |\n| GPU 배분 | 2027년 정부 GPU 3.3만 장 중 산업계·학계·연구계 1만 장 | 소속 기관 공모 일정 확인 |\n| K-문샷 | 2029 협업형 → 2032 감독형 → 2035 자율 연구형 AI 과학자 로드맵 | 관심 분야 체크 |\n\n---\n\n## 7. 스타트업 4월 트랙 정리표\n\n| 항목 | 내용 |\n| --- | --- |\n| 대상 | 중소기업·스타트업 주관 컨소시엄 (독파모 Track 2) |\n| 규모 | 2팀 · 팀당 GPU 500장 (2027년 말까지 지원) |\n| 공모 시점 | 2027년 4월 공모·평가·선정, 이후 매년 새 공모 |\n| 목표 | 산업·공공 현장용 경량·특화 모델 |\n| 자부담 | 2027년 중소·스타트업 GPU 자부담금 약 38% 인하 (12.30 GPU 배분계획) |\n| 독파모 참여기업 | 독파모 참여 기업도 프론티어 AI 도전 가능 — 3차 평가에서 오픈웨이트 모델에 준하는 성능을 낸 기업이 유리하다는 부총리 발언 |\n\n---\n\n## 8. 확정 vs 미확정 구분표\n\n| 구분 | 확정·의결 | 아직 미정 |\n| --- | --- | --- |\n| 조직 | 2027.7 출범 목표 · 공공 30% 미만 | 선정 컨소시엄(최종 1곳) |\n| 모델 | 2027년 2조 파라미터 이상 착수 요건 | 초기 모델 규모(2조~4조) · 첫 성과(2027년 말~2028년 상반기) |\n| 자금 | 정부 2027년 4조6,450억 출자 | 민간 출자 확정 금액·현물 가치 |\n| 공개 | 최상위 모델은 국내 기관·기업 공유 · 경량 모델은 오픈소스 공급 방침 | 공개 범위·조건(컨소시엄 제안을 평가에 반영) |\n| 공고 | 12.31~3.30 · 1.7 설명회 · 입찰보증금 100억 | 세부 서류·평가표(12.31 공고문) |\n\n---\n\n## 9. 복붙 템플릿 4종\n\n**① 교수님·연구실에 보내는 공유 메시지**\n\n\"[교수님] 안녕하세요, [이름]입니다. 12월 30일 과기정통부가 「프론티어AI 사업 추진계획(안)」을 의결했다는 보도를 보고 공유드립니다. 정부 4조6,450억 + 민간 출자로 2027년 7월 출범하는 민관 합자 AI 기업을 세우고, 공모는 12월 31일~3월 30일입니다. 주관은 기업이지만 대학·정부출연연구기관이 협력 기관으로 참여할 수 있고, 핵심 인력 확보 계획이 평가 비중이 크다고 합니다. 1월 7일 오후 2시 서울 종로 설명회가 있으니, 우리 연구실의 [분야] 역량으로 협력 기관 참여가 가능한지 여쭤보고 싶습니다.\"\n\n**② 팀 내부 공유 5줄 요약**\n\n\"1) 12.30 의결: 정부 4조6,450억 출자 + 민간 출자, 2027년 7월 출범 목표\n2) 모델: 2027년부터 2조 파라미터 이상, 초기 목표 2조~4조\n3) 공모: 12.31~3.30, 1.7(목) 14시 설명회(서울 종로 센트로폴리스)\n4) 요구: GPU 1만 장 인프라 · 2조 파라미터 기술력 · 핵심 인력 · 데이터 · 자금\n5) 스타트업 문: 4월 경량·특화 트랙 2팀 · GPU 500장\"\n\n**③ 사업설명회 참석 노트**\n\n\"일시: 2027.1.7(목) 14:00 / 장소: 서울 종로 센트로폴리스 3층 컨퍼런스룸\n확인할 것: ① 제출 서류·평가표 배점 ② 현물출자 가치평가 방식 ③ 협력 기관 요건 ④ 핵심 인력 증빙 ⑤ CB 조건 ⑥ GPU 확보 인정 기준 ⑦ 4월 스타트업 트랙 일정\n질문: 5번 질문 리스트에서 3개 골라 가기\"\n\n**④ 컨소시엄 역할 정리표 (빈칸)**\n\n\"| 역할 | 기관 | 내는 것 | 담당 |\n| 주관 | [기업명] | 자금·인력·모델 | [담당자] |\n| 컴퓨팅 | [기관명] | GPU [장수]·인프라 | [담당자] |\n| 데이터 | [기관명] | 데이터 [건수]·라이선스 | [담당자] |\n| 연구 | [대학·연구기관] | 모델·인력 [명] | [담당자] |\n| 투자 | [투자사] | [금액] | [담당자] |\"\n\n---\n\n## 10. FAQ 6개\n\n**Q. 공모는 누가 낼 수 있나요?**\n기술력 있는 기업이 주관하고, AI 서비스·데이터·인프라 기업, 대학, 정부출연연구기관, 글로벌 재무적 투자자가 협력 기관으로 참여합니다. 일반 컨소시엄과 중소·스타트업 주관 컨소시엄을 나눠 받지만 최종 선정은 한 곳입니다. 대학생 개인 자격의 공모는 없습니다.\n\n**Q. 9조원은 어디서 나오나요?**\n정부가 2027년 4조6,450억원(프론티어AI 4조6,250억 + AGI 200억)을 출자하고 민간이 그 이상을 냅니다. 일반 컨소시엄은 2027년 4조6,450억·2030년까지 6조9,680억 이상, 스타트업 주관은 2027년 2조3,225억·2030년까지 4조6,450억 이상입니다. 현금뿐 아니라 컴퓨팅 인프라·IP·데이터도 출자로 인정됩니다.\n\n**Q. 입찰보증금 100억원은 어디에 적혀 있나요?**\n과기정통부 「프론티어AI 사업 추진계획(안)」 원문(msit.go.kr 게시)에 \"진정성 갖고 참여 가능한 100억원 규모로 설정\"이라고 명시돼 있습니다. 공고문에서 납부 방식·반환 조건을 확인하세요.\n\n**Q. 독파모는 없어지나요?**\n아닙니다. 독파모(독자 AI 파운데이션 모델)는 산업·공공 현장용과 경량·특화 모델로 이어가고, 프론티어 AI는 최상위 모델 추격을 맡습니다. 3차 평가를 통과한 2팀은 4차 개발로 팀당 B200 기준 GPU 2,000장을 지원받고, 프론티어 AI 주관사로 선정되면 출범에 맞춰 GPU 지원이 회수됩니다.\n\n**Q. 대학생·취준생은 뭘 챙기나요?**\n핵심 인력 확보 계획이 평가 비중이라 2027년 하반기부터 채용·협업 수요가 생길 수 있습니다. 같은 날 의결된 GPU 배분계획에서 산업계·학계·연구계에 1만 장이 배정됐고, 중소·스타트업 자부담금도 약 38% 인하됩니다.\n\n**Q. 첫 성과는 언제 나오나요?**\n배경훈 부총리는 초기 목표 파라미터 2조~4조 개, 궁극적으로 10조 개까지 도전한다고 밝혔고, 첫 성과는 \"빨리 준비되면 2027년 말, 아니면 2028년 상반기\"가 될 수 있다고 말했습니다.\n\n---\n\n## 11. DM 회신 첫 문구\n\n\"안녕하세요! 요청하신 프론티어 AI 참여 준비 키트 보내드려요 🙌 ① 핵심 숫자 한 표 ② 공모 준비 타임라인 ③ 컨소시엄 요구사항 체크리스트 10줄 ④ 1.7 설명회 질문 7개 ⑤ 대학·연구실 참여 경로 ⑥ 4월 스타트업 트랙 ⑦ 확정 vs 미확정 ⑧ 복붙 템플릿 4종 ⑨ FAQ가 들어 있어요. 공모는 12월 31일~2027년 3월 30일, 설명회는 1월 7일 오후 2시 서울 종로입니다!\"\n\n**출처**: 과학기술정보통신부 보도참고·보도자료(2026-12-30 16:00) · 「프론티어AI 사업 추진계획(안)」(제17회 과학기술관계장관회의 제1호 안건, msit.go.kr) · 연합뉴스·디지털타임스·ZDNet·파이낸셜뉴스·AI투데이(2026-12-30).\n**기준일 2026-12-30** · 공고 전 계획안·보도 기준이며, 최종 조건은 12.31 공모 공고문과 1.7 설명회 안내를 확인하세요.\n\n[빈칸 채우기 지시문]\n- 소속·연구실: {{org}} — 협력 기관 참여 제안 메시지의 [교수님] 자리에 넣고, 연구실 역량·데이터·인력 요약을 1장으로 정리\n- 관심 기술 분야: {{field}} — 핵심 인력·모델 역량 제안서의 대표 논문·모델·프로젝트 3개를 {{field}} 기준으로 고르기\n- 참여 형태: {{form}} — {{form}}으로 참여한다고 가정하고 1.7 설명회 질문 7개 중 3개 골라 가기\n- 프론티어 AI: 12.30 의결 · 정부 4조6,450억 + 민간 출자(9조원+) · 2027년 7월 출범 목표 · 2조 파라미터 이상\n- 공모 12.31~2027.3.30 · 1.7(목) 14시 서울 종로 사업설명회 · 1,000점 중 800점 이상 적격 · 입찰보증금 100억\n- 대학·정부출연연구기관은 협력 기관으로 참여 가능 · 스타트업은 4월 경량·특화 트랙 2팀·GPU 500장\n※ 공고 전 계획안·보도 기준(2026-12-30) · 최종 조건은 12.31 공고문·1.7 설명회에서 확인.",
        },
        builder: {
          title: "소속·관심 분야·참여 형태 3칸이면 설명회 질문과 참여 제안이 나와요",
          fields: [
            {
              key: "org",
              label: "소속·연구실",
              placeholder: "예: 대학 AI 연구실",
              fallback: "대학 AI 연구실",
              examples: [
                "대학 AI 연구실",
                "스타트업 개발팀",
                "기업 AI 전략팀",
              ],
            },
            {
              key: "field",
              label: "관심 기술 분야",
              placeholder: "예: 대규모 언어모델 학습",
              fallback: "대규모 언어모델 학습",
              examples: [
                "대규모 언어모델 학습",
                "추론 최적화·경량화",
                "AI 안전·정렬",
              ],
            },
            {
              key: "form",
              label: "참여하고 싶은 형태",
              placeholder: "예: 협력 기관 참여",
              fallback: "협력 기관 참여",
              examples: [
                "협력 기관 참여",
                "핵심 인력 참여",
                "4월 스타트업 트랙",
              ],
            },
          ],
        },
        links: [
          {
            label: "릴스 보기",
            href: "https://www.instagram.com/reel/DhlMKCbhdE1/",
            primary: true,
          },
          {
            label: "과기정통부 보도자료",
            href: "https://www.msit.go.kr/",
          },
        ],
      },

    {
        id: "koreanlaw",
        kind: "reel",
        cat: "ai",
        date: "2026-12-31",
        isNew: true,
        title: "챗지피티 플러그인 추천 — 챗GPT가 지어낸 '법 조문', 진짜인지 대조해 주는 플러그인",
        sub: "12.25 공식 플러그인 등재 Korean Law·kordoc · 12.30 법제처 MCP v1.2.0 도구 43개 · 설치 3단계 · 인용 검증 · HWP↔마크다운 · 주의점",
        thumb: "assets/thumbs/reel-koreanlaw.jpg",
        summary: [
          "12월 25일 공무원(류승인 서울 광진구청 AI 전문관)이 비전공 바이브 코딩으로 만든 '법령 MCP(Korean Law)'와 한글 문서 도구 'kordoc(코닥)'이 챗GPT 공식 플러그인에 등재됐습니다. 둘 다 MIT 오픈소스이고, 플러그인 메뉴에서 검색해 설치한 뒤 대화창에 @Korean Law·@kordoc으로 부릅니다.",
          "Korean Law는 법제처 42개 API를 도구 10개로 묶어 법령·판례·행정규칙·자치법규·조약·해석례 원문을 조회하고, AI 답변의 법령 인용이 실제로 있는지 숫자까지 대조합니다. 법제처 연결가이드 예시에서는 \"근로기준법 제28조, 90일 이내\"의 숫자 불일치(원문 \"3개월 이내\")를 잡아냅니다. kordoc은 HWP·HWPX·PDF·오피스를 마크다운으로, 마크다운을 HWPX 공문서로 바꿉니다.",
          "12월 30일 법제처는 판례·해석례에 인용된 법조문을 사건·처분 시점과 연결한 데이터 약 77만 건을 오픈 API로 개방하고, 같은 날 OPEN LAW MCP를 v1.2.0(도구 43개)으로 올렸습니다. 커넥터 주소 law.go.kr/lawmcp 하나로 챗GPT·클로드·제미나이에서 인증키 없이 씁니다. 셋 다 조회 전용이며 법률 자문이 아닙니다.",
        ],
        copy: {
          label: "설치 체크리스트 10줄 + 설치 3단계 + 복붙 질문 12개 + 인용 검증 문장 3개 + 안 보일 때 해결표 + 본인 키(OC) 발급 4단계 + FAQ 6개",
          text: "# 법령 플러그인 세팅 키트 — Korean Law · kordoc · 법제처 OPEN LAW MCP\n\n2026-12-31 기준 · @aitrenddaily.kr 릴스 「챗지피티 플러그인 추천」 댓글 DM 보상 자료 · 전부 무료\n\n이 문서 하나로 오늘 바로 할 수 있는 것: ① 챗GPT 플러그인 Korean Law·kordoc 설치 ② 법제처 공식 OPEN LAW MCP 연결 ③ 복붙 질문 12개로 바로 조회·인용 검증 ④ HWP 파일 변환·서식 채우기.\n\n---\n\n## 0. 30초 요약 — 오늘 쓰는 세 가지\n\n| 도구 | 한 줄 설명 | 부르는 법 | 요금 |\n|---|---|---|---|\n| Korean Law (Korean Law Search) | 법제처 원문에서 법령·판례·행정규칙·해석례 조회 + AI 답변 인용 검증 (도구 10개) | `@Korean Law` | 무료 (MIT) |\n| kordoc (코닥) | HWP·HWPX·PDF·오피스 → 마크다운, 마크다운 → HWPX 공문서, 양식 채우기 (도구 23개) | `@kordoc` | 무료 (MIT) |\n| 법제처 OPEN LAW MCP | 법제처 공식 커넥터. 도구 43개 (v1.2.0 · 2026.12.30) | 플러그인 목록에서 선택 | 무료 (공공) |\n\n- 만든 곳: Korean Law·kordoc = 류승인 서울 광진구청 AI 전문관의 개인 오픈소스(비전공 바이브 코딩) · 12월 25일 챗GPT 공식 플러그인 등재\n- 법제처 MCP = 법제처 공식 · 12월 30일 v1.2.0(도구 5개 추가, 합계 43개) · 주소 `https://www.law.go.kr/lawmcp` 하나, 인증키 없음\n- 셋 다 조회 전용입니다. 조문이 있는지 대조하는 도구이지, 내 사건을 판단해 주는 법률 자문이 아닙니다.\n\n---\n\n## 1. 설치 전 체크리스트 10줄 (복사해서 하나씩 지워 가세요)\n\n- [ ] 챗GPT 화면 왼쪽 메뉴에 **플러그인**이 보이는지 확인 (웹·데스크톱·모바일, `chatgpt.com/plugins`)\n- [ ] 회사·학교 워크스페이스 계정이면 관리자가 플러그인을 막지 않았는지 확인\n- [ ] **Korean Law** 검색 → **플러그인 설치** 단추가 보이는지 확인 (안 보이면 5번 표로)\n- [ ] **kordoc** 검색 → **플러그인 설치** (HWP 다룰 때만, 없어도 법령 조회는 됩니다)\n- [ ] 첫 질문은 `@Korean Law 근로기준법 제74조 현행 조문 알려줘`로 — 멘션 `@`가 실제로 붙는지 확인\n- [ ] 방금 받은 답변을 `@Korean Law 이 답변의 법령 인용이 실제로 있는지 검증해줘`로 다시 대조 (이름·연락처는 지우고)\n- [ ] 답변 아래 law.go.kr 출처 링크가 붙었는지 확인 — 없으면 \"출처 링크 포함해서\"라고 다시 요청\n- [ ] 법제처 공식 커넥터를 쓸 거면: 플러그인 → 추가 → 사용자 지정 MCP 서버 → **인증을 \"인증 없음\"으로 변경**\n- [ ] kordoc 원격 검사(날짜·금액·예산)에는 개인정보·비공개 내용을 넣지 않겠다고 정해 두기 (공개 발췌 2,000자까지)\n- [ ] 중요 결정은 law.go.kr 원문 + 전문가 확인을 거치겠다고 정해 두기\n\n---\n\n## 2. 설치 3단계 — 그대로 따라 하기\n\n### A. Korean Law (공식 플러그인)\n1. ChatGPT 왼쪽 메뉴 **플러그인** 열기 (`chatgpt.com/plugins` — 웹·데스크톱·모바일)\n2. **Korean Law** 검색 → 고르기 → **플러그인 설치** (필요한 앱이 있으면 Connect로 계정 인증)\n3. 대화창에 `@Korean Law` 입력 → 이름 고르기 → 질문. 입력창 `+`나 Plugins 메뉴에서 골라도 됩니다.\n\n- 플러그인 페이지 정보(12/31 확인): 이름 Korean Law Search · 카테고리 Education & Research · 개발 Seungin Ryu · 앱 이름 korean-law · 서버 `https://mcp.gomdori.app/law/openai`\n- 공식 플러그인은 **서버 주소·인증키 없이 공용 한도(분당·하루)**로 조회합니다. 내 키로 따로 쓰고 싶으면 5번(본인 키)으로.\n\n### B. kordoc (코닥)\n1. 플러그인 메뉴에서 **kordoc** 검색 → **플러그인 설치** (플러그인 페이지 이름 KorDoc · 카테고리 Productivity)\n2. 대화창에 파일 첨부(HWP·HWPX·PDF 등) → `@kordoc`과 함께 요청\n3. 파일 변환·HWPX 생성은 ChatGPT의 코드 실행 환경에서 처리됩니다(Node.js 20 이상, 처음 한 번 npm 내려받기). 문서는 개발자에게 전송되지 않습니다.\n\n### C. 법제처 OPEN LAW MCP (공식 커넥터)\n1. 왼쪽 메뉴 **플러그인 → 추가 → 사용자 지정 MCP 서버 추가**\n2. 이름은 자유(예: `klaw_mcp`) · 커넥터 주소 `https://www.law.go.kr/lawmcp` (소문자 그대로) · **인증을 \"인증 없음\"으로 변경** (처음엔 OAuth로 되어 있음)\n3. \"이해했으며 계속 진행하겠습니다\" 체크 → **플러그인으로 생성** → 새 채팅 입력창 `+`에서 고르기\n\n- Claude Code(터미널)는 한 줄: `claude mcp add --scope user --transport http law-mcp https://www.law.go.kr/lawmcp`\n- 같은 주소를 Claude(웹·데스크톱 앱)·제미나이(데스크톱 앱)에서도 씁니다. 별도 로그인·인증키 불필요.\n- 팁: 질문 앞에 **\"법령 도구 활용해서\"**를 붙이면 MCP 도구를 더 적극적으로 씁니다(법제처 연결가이드).\n- 옛 주소 `korean-law-mcp.fly.dev/mcp`는 2026.11.17부터 조회를 멈췄습니다. 커넥터에 같은 주소를 넣어 둔 양식이 있다면 `https://mcp.gomdori.app/law` 또는 법제처 주소로 바꾸세요.\n\n---\n\n## 3. 복붙 질문 12개\n\n### Korean Law — 법령·판례 (6개)\n| 하고 싶은 일 | 그대로 복사 |\n|---|---|\n| 현행 조문 읽기 | `@Korean Law 근로기준법 제74조 현행 조문 알려줘` |\n| 과거 시점 조문 | `@Korean Law 2023년 5월 10일 당시 도로교통법 제44조는 어땠어?` |\n| 판례 생사 추적 | `@Korean Law 대법원 2007다27670 판례 아직 유효해? 인용한 후속 판례도 보여줘` |\n| AI 답변 인용 검증 | `@Korean Law 이 답변의 법령 인용이 실제로 있는지 검증해줘. 출처 조문 번호와 원문 인용도 같이 보여줘` |\n| 별표·과태료 | `@Korean Law 임금명세서를 안 주면 과태료가 얼마인지 시행령 별표까지 찾아줘` |\n| 학칙·자치법규 | `@Korean Law 학생 식당·기숙사 관련 대학 학칙 조항을 찾아줘` (v1.1.0부터 학칙·공공기관 규정 포함) |\n\n### kordoc — 한글 문서 (4개)\n| 하고 싶은 일 | 그대로 복사 |\n|---|---|\n| HWP → 마크다운 | `@kordoc 이 HWP 파일을 Markdown으로 바꿔줘` |\n| 초안 → HWPX 보고서 | `@kordoc 이 초안으로 보고서 양식 HWPX 만들어줘` |\n| 서식 빈칸 채우기 | `@kordoc 이 신청서 서식의 빈칸을 채워줘. 신청인은 홍길동, 신청일은 2026. 12. 25.` |\n| 서식 유지하며 문구 수정 | `@kordoc 이 문서의 \"접수 마감\"을 \"신청 마감\"으로 바꿔줘. 서식은 그대로 두고` |\n\n### 법제처 OPEN LAW MCP — 공식 커넥터 (2개)\n| 하고 싶은 일 | 그대로 복사 |\n|---|---|\n| 상황으로 법령 찾기 | `법령 도구 활용해서 임금명세서를 안 주면 과태료가 얼마인지 알려줘` |\n| 조문에 붙은 판례 보기 | `법령 도구 활용해서 근로기준법 제28조에 인용된 판례와 해석례를 보여줘` |\n\n---\n\n## 4. 인용 검증 문장 3개 — 챗GPT가 쓴 답을 그대로 넣어 보세요\n\n1. `@Korean Law 이 답변의 법령 인용이 실제로 있는지 검증해줘: \"부당해고를 당하면 근로기준법 제28조에 따라 해고일부터 90일 이내에 노동위원회에 구제신청을 할 수 있다\"`\n   → 실제 예시(법제처 연결가이드, 2026-11-05 확인): 조문은 실존하지만 **숫자 불일치** — 원문은 \"3개월 이내\"입니다.\n2. `@Korean Law 이 인용이 맞는지 검증해줘: \"근로기준법 제74조는 산전후 휴가를 규정하고 있습니다. 휴가 기간은 90일이다\"`\n   → 조문 번호·제목·숫자를 각각 대조해 표로 돌려받으면 어디가 틀렸는지 바로 보입니다.\n3. `@Korean Law 이 문장에서 인용한 조문 번호가 실제로 존재하는지, 폐지된 조문은 아닌지 확인해줘: (내가 쓴 문장)`\n\n- 검증할 글은 **이름·연락처 같은 개인정보를 지우고** 넣으세요(도구 설명서).\n- \"조문이 있다\"는 확인과 \"내 사건에 적용된다\"는 판단은 다릅니다. 중요 결정은 원문 + 전문가 확인.\n\n---\n\n## 5. 안 보일 때 해결표\n\n| 증상 | 먼저 확인 | 해결 |\n|---|---|---|\n| 플러그인 메뉴에 Korean Law 설치 단추가 없음 | 요금제·워크스페이스·역할·지역 | 회사 계정이면 관리자 설정 확인 · 또는 아래 법제처 공식 커넥터 / 맞춤형 MCP 서버로 연결 |\n| `@Korean Law`가 멘션으로 안 뜸 | 이름이 다르게 검색됨 | 플러그인 페이지 제목은 \"Korean Law Search\" · 설치돼 있으면 `+` → Plugins에서 고르기 |\n| 설치는 됐는데 답이 조회를 안 함 | 질문이 너무 일반적 | 질문 앞에 \"법령 도구 활용해서\" · \"law.go.kr 원문에서 찾아서 출처 링크와 함께\" |\n| 공용 한도가 몰려 대기가 생김 | 분당·하루 공용 한도 | 법제처 Open API 인증키(OC)를 무료로 받아 `https://mcp.gomdori.app/law?oc=본인키`(인증 없음)를 맞춤형 MCP 서버로 추가 |\n| 법제처 커넥터가 OAuth를 요구 | 인증 설정이 기본값 | 커넥터 편집에서 인증을 **\"인증 없음\"**으로 변경 |\n| kordoc이 파일을 못 읽음 | Node.js 20 이상 · 첫 npm 내려받기 | 잠시 기다렸다 다시 요청 · 파일 용량이 크면 핵심 페이지만 첨부 |\n| kordoc 원격 검사가 거절됨 | 공개 발췌 2,000자 초과 | 발췌 길이를 줄이거나, 개인정보·비공개 내용은 빼고 요청 |\n\n---\n\n## 6. 공용 한도 · 본인 키(OC) 발급 4단계\n\n1. `open.law.go.kr` 접속 → 회원가입·로그인\n2. Open API 활용신청에서 **국가법령정보 Open API 인증키(OC)** 무료 발급\n3. ChatGPT → 플러그인 → 추가 → 사용자 지정 MCP 서버:\n   - 이름: `klaw_mcp_mine` (자유)\n   - 주소: `https://mcp.gomdori.app/law?oc=발급받은키`\n   - 인증: **인증 없음**\n4. \"이해했으며 계속 진행하겠습니다\" 체크 → 플러그인으로 생성 → 새 채팅 `+`에서 선택\n\n- 참고: 공개 서버 `https://mcp.gomdori.app/law`는 하루 평균 약 165만 건(2026.11 실측, 연결 과정 요청 포함) 요청을 받습니다. 공식 플러그인은 이 공용 한도를 나눠 씁니다.\n- 법제처 공식 커넥터(`https://www.law.go.kr/lawmcp`)는 인증키 없이 도구 43개를 그대로 씁니다.\n\n---\n\n## 7. 확정 vs 확인 필요 (2026-12-31 기준)\n\n| 구분 | 내용 |\n|---|---|\n| 확인된 사실 | 12.11 커스텀 GPT 종료(대부분 계정, 이관은 유예 승인만) · 12.25 Korean Law·kordoc 공식 플러그인 등재(ZDNet·THE SHIFT) · 12.30 법제처 판례 연계 데이터 약 77만 건 오픈 API 개방 · OPEN LAW MCP v1.2.0(도구 43개) |\n| 문구가 엇갈림 | 보도자료(12.30)는 \"MCP에 법조문 연계 판례 조회 기능도 추가할 계획\" · 릴리즈 페이지·연결가이드는 v1.2.0(12.30)에 도구 5개 추가(43개)로 표기 — 쓰기 전 한 번 확인 |\n| 발표 예정 | 2027년 초 헌법재판소 결정례와 법조문 연결 데이터 개방 |\n| 미정·개인차 | 개별 플러그인의 설치·사용 가능 여부는 요금제·워크스페이스·역할·지역에 따라 다름 · 플러그인 표기 버전은 자주 바뀜(12/31 KorDoc 4.26.35) |\n\n---\n\n## 8. 주의 6가지\n\n1. **법률 자문이 아닙니다** — 조문 실존 확인과 사건 적용 판단은 다릅니다.\n2. **개인정보는 지우고 넣으세요** — 인용 검증 글에서 이름·연락처를 뺍니다.\n3. **공용 한도** — 인증키 없이 쓰면 분당·하루 한도만큼 기다릴 수 있습니다.\n4. **kordoc 원격 검사는 공개 발췌 2,000자까지** — 날짜·금액 표기 검토·예산 검산은 국내 KorDoc 서버로 전송. 개인정보·민감·비공개는 넣지 마세요. 파일 변환 같은 작업은 코드 실행 환경에서 처리되고 개발자에게 전송되지 않습니다.\n5. **요금제에 따라 안 보일 수 있음** — 플러그인 디렉터리는 모든 요금제에 열리지만 개별 설치는 요금제·역할·지역에 따릅니다.\n6. **주소·버전 변경 이력** — Korean Law 옛 주소(korean-law-mcp.fly.dev/mcp)는 2026.11.17부터 조회 중단 · Korean Law·kordoc 모두 업데이트가 잦습니다.\n\n---\n\n## 9. 자주 묻는 질문 6개\n\n**Q1. 커스텀 GPT에서 쓰던 건 어떻게 하나요?**\n12월 11일 이후 대부분 계정에서 종료됐고, 화면 이관은 유예 승인 고객만 됩니다(Enterprise 관리자는 ChatGPT Admin 플러그인으로 2027년 2월 28일까지). 반복 작업은 플러그인·스킬이나 프로젝트로 다시 만들면 됩니다. Custom Actions·선택한 모델·이전 대화·공유 설정은 이관되지 않습니다.\n\n**Q2. Korean Law와 법제처 OPEN LAW MCP, 뭘 쓰나요?**\n둘 다 법제처 원문을 봅니다. Korean Law는 플러그인 검색·설치만 하면 되고 리서치·판례 추적·인용 검증 도구(10개)가 묶여 있습니다. 법제처 MCP는 법제처가 직접 운영하는 공식 커넥터로 도구 43개(12/30 v1.2.0)를 주소 하나로 씁니다. 함께 써도 됩니다.\n\n**Q3. 무료인가요?**\n셋 다 무료입니다. Korean Law·kordoc은 MIT 오픈소스, 법제처 MCP는 공공입니다. Korean Law 공식 플러그인만 인증키 없이 공용 한도로 조회하고, 본인 키(OC)로 본인 한도를 쓸 수 있습니다.\n\n**Q4. 챗GPT에서만 되나요?**\nKorean Law는 Claude.ai 커스텀 커넥터·Claude Code·Cursor 같은 MCP 클라이언트에서도 됩니다. kordoc은 Claude 앱 플러그인 디렉터리에도 있습니다. 법제처 OPEN LAW MCP는 ChatGPT·Claude(웹·데스크톱 앱)·제미나이(데스크톱 앱)을 공식 지원합니다.\n\n**Q5. kordoc은 어떤 파일을 다루나요?**\nHWP 3.x·5.x, HWPX, HWPML, PDF, XLS·XLSX, DOCX, PPT·PPTX, ODT, 이미지(PNG·JPG·WebP·TIFF 등)를 마크다운으로 바꾸고, 반대로 마크다운에서 HWPX·HWP 공문서를 만듭니다. 양식(누름틀) 채우기·문서 비교·표기법·공공언어 검수·예산 검산까지 23개 도구입니다.\n\n**Q6. 어떤 질문부터 해 보면 좋나요?**\n`@Korean Law 근로기준법 제74조 현행 조문 알려줘` → 받은 답변을 `@Korean Law 이 답변의 법령 인용이 실제로 있는지 검증해줘`로 대조 → `@kordoc 이 HWP 파일을 Markdown으로 바꿔줘`. 세 번이면 감이 옵니다.\n\n---\n\n## DM 회신 첫 문구 (복사용)\n\n> 안녕하세요! @aitrenddaily.kr입니다 😊 요청하신 **법령 플러그인 세팅 키트** 보내드려요.\n> ① Korean Law·kordoc 설치 3단계 + 체크리스트 10줄 ② 복붙 질문 12개 ③ 인용 검증 문장 3개 ④ 안 보일 때 해결표 ⑤ 본인 키(OC) 발급 4단계 ⑥ FAQ 6개가 들어 있습니다.\n> 오늘은 `@Korean Law 근로기준법 제74조 현행 조문 알려줘` 한 줄부터 쳐 보세요. 막히면 이 대화에 답장 주세요!\n\n---\n\n*출처: OpenAI Help Center 「Custom GPT retirement and migration FAQ」·「Plugins in ChatGPT」·「Skills in ChatGPT」(12/31 열람) · chatgpt.com 플러그인 페이지 2건 · GitHub chrisryugj/korean-law-mcp·kordoc(12/31) · 법제처 보도자료(2026-12-30) · 법제처 OPEN LAW MCP 릴리즈·연결가이드(open.law.go.kr, 12/31 열람) · ZDNet(12/25)·THE SHIFT(12/26) / 기준일 2026-12-31. 이 문서는 안내용이며 법률 자문이 아닙니다.*\n\n---\n\n[빈칸 채우기 지시문]\n- 확인할 주제: {{topic}} — @Korean Law로 \"{{topic}}\" 관련 현행 조문을 찾고 law.go.kr 출처 링크와 함께 표로 정리\n- 다룰 문서: {{doc}} — @kordoc으로 이 문서를 Markdown으로 변환한 뒤 핵심 항목 5줄로 요약\n- 내 상황: {{level}} — {{level}} 입장에서 먼저 확인할 조문 3개와 인용 검증 문장 1개를 골라 주기\n- 기준일 2026-12-31 · Korean Law(플러그인) · kordoc(플러그인) · 법제처 OPEN LAW MCP v1.2.0(도구 43개, law.go.kr/lawmcp)",
        },
        builder: {
          title: "확인할 주제·다룰 문서·내 상황 3칸이면 첫 질문과 검증 문장이 나와요",
          fields: [
            {
              key: "topic",
              label: "확인할 주제",
              placeholder: "예: 알바 주휴수당",
              fallback: "알바 주휴수당",
              examples: [
                "알바 주휴수당",
                "전세 계약 갱신",
                "등록금 분할 납부",
              ],
            },
            {
              key: "doc",
              label: "다룰 문서",
              placeholder: "예: 학교 신청서 HWP",
              fallback: "학교 신청서 HWP",
              examples: [
                "학교 신청서 HWP",
                "공모전 제출 양식 HWPX",
                "보고서 초안 DOCX",
              ],
            },
            {
              key: "level",
              label: "내 상황",
              placeholder: "예: 대학생·알바",
              fallback: "대학생·알바",
              examples: [
                "대학생·알바",
                "사회초년생",
                "취준생",
              ],
            },
          ],
        },
        links: [
          {
            label: "릴스 보기",
            href: "https://www.instagram.com/reel/DhnwihbB501/",
            primary: true,
          },
          {
            label: "Korean Law GitHub",
            href: "https://github.com/chrisryugj/korean-law-mcp",
          },
          {
            label: "법제처 OPEN LAW MCP 가이드",
            href: "https://open.law.go.kr/LSO/mcp/mcpConnectGuide.do",
          },
        ],
      },

    {
        id: "ai2027",
        kind: "reel",
        cat: "ai",
        date: "2027-01-01",
        isNew: true,
        title: "2027년부터 달라지는 것 — AI로 바뀌는 지원금·수당, 7월을 기다려야 받는 것도 있습니다",
        sub: "1월 4일 산업은행 4조 · 1월 31일 15:00 GPU 3,072장 · 국민내일배움카드 개편 · 7월 제조 AI 펠로 월 100만 원 · 3월 9일 개인정보 특례 · 모두의 AI 무료",
        thumb: "assets/thumbs/reel-ai2027.jpg",
        summary: [
          "재정경제부가 12월 31일 「2027년부터 이렇게 달라집니다」를 냈고 목차에 '누구나 누리는 AI 일상화'가 들어 있습니다. 2027년 AI 제도는 한꺼번에 오지 않습니다. 1월에 교육·자금 창구가 열리고, 3월 9일 개인정보 AI 특례와 3월 10일 AI 데이터센터 특별법으로 규칙이 바뀌고, 6~7월에 공공 AI와 제조 AI 교육이 문을 엽니다.",
          "1월 안에 챙길 것은 세 가지입니다. 국민내일배움카드 AI 캠퍼스가 1만→2만 명, K-디지털 크레딧이 6.6만→10만 명으로 늘고 비수도권 특별훈련수당은 월 40만→50만 원(인구감소지역 60만→80만 원), 비수도권 훈련비 자부담은 면제됩니다. 청년 여성 AX 취업지원 패키지는 훈련비 전액 무료에 취업성공수당 60만 원. 1월 4일 산업은행 메가프로젝트 특별자금 4조 원이 나오고, 1월 31일 15:00에는 GPU 3,072장 공모가 마감합니다.",
          "7월에는 제조 AI 펠로가 신설 예정입니다. 4대 과학기술원에서 12주 제조 AX 교육과 월 100만 원을 받고 최대 12개월 인턴십이 이어집니다(상반기 공고). 모두의 AI(12.15)와 정부24 AI국민비서(12.23)는 이미 무료로 쓸 수 있고, 6월~ AI 민생 10대 프로젝트·7월 법령 AI 검색이 뒤를 잇습니다. 금액·일정은 시행령·공고로 확정되니 신청 전 원문을 확인하세요.",
        ],
        copy: {
          label: "월별 일정표 + 신청 전 확인 질문 10개 + 국민내일배움카드 2026→2027 표 + 복붙 체크리스트 12줄 + FAQ 6개",
          text: "# 2027 AI 지원금·수당 캘린더 — 신청 전 확인 질문 · 월별 일정표 · 복붙 체크리스트\n\n2027-01-01 기준 · @aitrenddaily.kr 릴스 「2027년부터 달라지는 것」 댓글 DM 보상 자료 · 전부 무료\n\n이 문서 하나로 오늘 바로 할 수 있는 것: ① 1월 안에 움직일 세 곳(고용24·여성경력온센터·aiinfrahub.kr) 확인 ② 1월 4일·1월 31일 15:00 달력에 적기 ③ 신청 전 확인 질문 10개로 자격·마감·자부담 걸러내기 ④ 7월 제조 AI 펠로 상반기 공고 알림 걸어 두기.\n\n---\n\n## 0. 30초 요약 — 2027년 AI 제도 달력\n\n| 시기 | 제도·사업 | 한 줄 내용 | 누구에게 |\n|---|---|---|---|\n| 1월 1일~ | 청년일자리도약장려금 확대 | 비수도권 청년 2년 1,440~1,800만 원 · 수도권 480만 원 | 취업한 청년 |\n| 1월~ | 청년 여성 AX 취업지원 패키지 | 훈련비 전액 무료 · 참여촉진수당 최대 40만·취업성공수당 60만 원 | 청년 여성 |\n| 1월 4일 | 산업은행 메가프로젝트 특별자금 | AI·반도체·피지컬 AI에 4조 원 · 중소·중견 최대 연 1.4%p 우대 | 창업·스타트업 |\n| 1월 31일 15:00 | 첨단 GPU 공모 마감 | B300·B200·H200 3,072장 · 학계·연구계 무상 | 대학원·연구실 |\n| 3월 9일 | 개인정보 AI 활용 특례 시행 | 보호위 심의·의결을 거치면 AI 개발에 활용 가능 | 기업·개발자 |\n| 3월 10일 | AI 데이터센터 특별법 시행 | 인허가 일괄처리·타임아웃제 · 비수도권 전력평가 면제 | 데이터센터 사업자 |\n| 6월~ | AI 민생 10대 프로젝트 | 장보기·국세·경찰 민원 등 공공 AI 서비스 10종 | 전 국민 |\n| 7월 | 제조 AI 펠로 양성사업 | 4대 과기원 12주 교육 + 월 100만 원 + 최대 12개월 인턴십 | 학·석사 졸업생 등 |\n| 7월 | 국가법령정보센터 AI 법령검색 | 일상 언어로 법령·판례·해석례 검색 | 전 국민 |\n\n- **이미 문을 연 것**: 모두의 AI(2026-12-15) · 정부24 AI국민비서 대화형(2026-12-23) · 국민내일배움카드 2027 개편(2026-12-28 발표).\n- **출처**: 재정경제부 「2027년부터 이렇게 달라집니다」(2026-12-31) · 고용노동부(12-28) · 과기정통부(12-31) · 산업은행(12-30) · 법제처(12-03) / 기준일 2027-01-01.\n\n---\n\n## 1. 1월 안에 움직일 3가지 — 복붙 체크리스트 12줄\n\n- [ ] 고용24(`work24.go.kr`)에 로그인해 **국민내일배움카드 잔액·발급 가능 여부** 확인\n- [ ] 고용24에서 **'AI 캠퍼스'** 과정 검색 — 기관 소재지(수도권/비수도권/인구감소지역)부터 보기\n- [ ] 같은 과정이라도 **기관 소재지에 따라 특별훈련수당이 월 10만~20만 원** 갈린다고 기억해 두기\n- [ ] 비수도권 훈련기관이라면 **자부담 면제·지역혁신트랙** 해당 여부 확인\n- [ ] 청년 여성이라면 **지역 여성경력온센터**에 '청년여성 AX' 과정 모집 일정·대상 연령 문의\n- [ ] 청년 여성 AX 패키지: 훈련비 전액 무료 · 참여촉진수당 최대 40만 원 · 취업성공수당 60만 원 확인\n- [ ] 창업·법인 준비 중이면 **1월 4일 산업은행 메가프로젝트 특별자금** 4조 원 공고문 열기\n- [ ] 대학원·연구실이라면 **aiinfrahub.kr** 에서 27-1차 GPU 공모 공고 확인 (과제당 서버 1~32대)\n- [ ] 달력에 **1월 11일 13:30 현장 설명회**(누리꿈스퀘어)와 **1월 31일 15:00 마감** 입력\n- [ ] GPU 공모는 **학계·연구계 무상이지만 연구결과 공개 필수** — 산업계는 자부담 확인\n- [ ] **모두의 AI**(에이닷올·톡톡박사·이음큐브) 중 하나 열어 '내가 받을 수 있는 혜택' 질문\n- [ ] **정부24 AI국민비서**에 \"등본 떼줘\" 입력해 대화형 발급 한 번 써 보기\n\n---\n\n## 2. 신청 전 확인 질문 10개 — 지원금·훈련·공모 공통\n\n| # | 물어볼 것 | 왜 중요한가 | 어디서 확인 |\n|---|---|---|---|\n| 1 | 내 나이·소득·재직 상태가 자격에 들어가나? | 같은 사업도 세대·연령·소득 기준이 붙습니다 | 공고문 '지원 대상' |\n| 2 | 신청 기간과 **마감 시각**은? | 1월 31일 15:00처럼 시각까지 정해진 공모가 있습니다 | 공고문·신청 사이트 |\n| 3 | 훈련기관·과정 **소재지**는 어디인가? | 비수도권·인구감소지역 수당 차이가 월 10만~20만 원 | 고용24 과정 정보 |\n| 4 | **자부담금**이 있나, 얼마인가? | 비수도권 훈련비 자부담 면제, GPU 산업계 자부담 등 | 공고문·고용24 |\n| 5 | 수당은 **언제·어떻게** 지급되나? | 출석률·수료 후 지급 등 조건이 붙습니다 | 운영기관 안내 |\n| 6 | 다른 지원과 **중복**되나? | 국민내일배움카드·지자체 사업과 겹치면 조정됩니다 | 고용센터·운영기관 |\n| 7 | 선정·결과는 **언제** 통보되나? | GPU 공모는 2월 중 선정 예정 | 공고문 일정 |\n| 8 | **의무**가 붙나? | GPU 학계 과제는 연구결과 공개 필수 | 공고문 유의사항 |\n| 9 | 대출이면 **금리·기간·한도**는? | 우대금리 1.40%p는 최대치, 실제 금리는 신용도에 따라 차등 | 은행 상담 |\n| 10 | 올해 **공고가 이미 나왔나**, 예고만 됐나? | 제조 AI 펠로·6월 사업은 아직 공고 전입니다 | 부처 누리집 |\n\n---\n\n## 3. 월별 일정표 — 달력에 적어 둘 날짜\n\n**1월**\n- 1월 1일~: 청년일자리도약장려금 확대 (비수도권 2년 1,440~1,800만 원 · 수도권 480만 원)\n- 1월~: 청년 여성 AX 취업지원 패키지 — 지역별 1분기 모집\n- 1월 4일(월): 산업은행 메가프로젝트 특별자금 4조 원 + 5극3특 성장엔진 특별자금 2조 원 출시\n- 1월 11일(월) 13:30: GPU 공모 현장 설명회 (누리꿈스퀘어)\n- 1월 31일(일) 15:00: AI컴퓨팅 자원 운용지원 GPU 공모 27-1차 마감 — 3,072장\n- 1월 중: 노무제공자 특화훈련 운영기관 공모 (잠정)\n- 상시: 국민내일배움카드 신청·잔액 확인 (고용24)\n\n**3월**\n- 3월 9일(화): 개인정보 보호법 AI 개발 특례 시행 (제28조의12~15)\n- 3월 10일(수): 인공지능 데이터센터 산업 진흥 특별법 전면 시행\n\n**6월**\n- 6월~: AI 민생 10대 프로젝트 차례로 개시·확대\n\n**7월**\n- 7월: 제조 AI 펠로 양성사업 신설 예정 (상반기 공고)\n- 7월: 국가법령정보센터 AI 법령검색 전 국민 개통 예정\n\n**이미 열림**: 모두의 AI(12월 15일) · 정부24 AI국민비서(12월 23일) · 국민내일배움카드 개편 적용(12월 28일 발표)\n\n---\n\n## 4. 국민내일배움카드 2027 개편 — 2026 → 2027 표\n\n카드는 **15~74세**(공무원·고소득 자영업자 등 제외)면 발급되고, **5년간 300~500만 원**의 훈련비를 쓸 수 있습니다. 신청·잔액 확인은 고용24(`work24.go.kr`) 또는 고용센터.\n\n| 항목 | 2026년 | 2027년 |\n|---|---|---|\n| AI 캠퍼스(K-디지털 트레이닝 AI 훈련) | 1만 명 | **2만 명** |\n| K-디지털 크레딧(디지털 기초역량) | 6.6만 명 | **10만 명** |\n| AI 캠퍼스 특별훈련수당 — 비수도권 | 월 40만 원 | **월 50만 원** |\n| AI 캠퍼스 특별훈련수당 — 인구감소지역 | 월 60만 원 | **월 80만 원** |\n| 기업·대학·혁신훈련기관 등 — 비수도권 | 월 20만 원 | **월 30만 원** |\n| 기업·대학·혁신훈련기관 등 — 인구감소지역 | 월 30만 원 | **월 50만 원** |\n| 비수도권 훈련비 자부담 | 본인 부담 | **면제** |\n| 지역혁신트랙 | 없음 | **신설** (수도권 훈련기관 + 비수도권 대학·기관 컨소시엄) |\n| 노무제공자 특화훈련 | 없음 | **신설** (특수형태근로·플랫폼·자영업, 카드 없이 참여) |\n\n*출처: 고용노동부 보도자료 「2027년, 국민내일배움카드와 함께 새로운 내일을 준비하세요」(2026-12-28) / 기준일 2027-01-01*\n\n- **지역혁신트랙**은 수도권 훈련기관과 비수도권 대학·훈련기관이 컨소시엄을 이뤄 운영하는 새 트랙입니다.\n- **노무제공자 특화훈련**은 카드 발급 없이 참여할 수 있고, 운영기관은 1월 중 공모 예정입니다.\n\n---\n\n## 5. 청년 여성 AX 취업지원 패키지 — 확인 순서\n\n1. 가까운 **여성경력온센터**(2026-12-01 기존 새일센터에서 명칭 변경)에 '청년여성 AX' 과정 모집 시기·대상 연령 문의\n2. **청년 여성**: 훈련비 전액 무료 + 참여촉진수당 최대 40만 원 + 취업성공수당 60만 원\n3. **채용 기업**: 고용유지지원금 최대 480만 원\n4. 2027년 청년여성 AX 인재양성 사업: 전국 10개 시·도 27개 사업 신청 → **8개 시·도 21개 과정** 선정, 1분기 모집\n5. 과정별 모집 시기·인원·세부 지원은 지역 센터 공고가 기준입니다.\n\n---\n\n## 6. 산업은행 4조 · GPU 3,072장 — 숫자만 먼저\n\n**산업은행 메가프로젝트 특별자금 — 1월 4일(월) 출시**\n- 규모: **4조 원** (+ 5극3특 성장엔진 특별자금 2조 원 = 6조 원)\n- 대상: 3대 메가프로젝트(반도체·AI 데이터센터·피지컬 AI)와 전·후방 밸류체인\n- 우대금리: 중소·중견 원화 **최대 연 1.40%p**, 그 외 1.00%p, 외화 0.60%p·0.40%p\n- 실제 금리는 기업 신용도 등에 따라 차등 — 대학생 개인이 바로 받는 상품이 아닙니다.\n\n**과기정통부·NIPA 「2027년 AI컴퓨팅 자원 운용지원」 GPU 27-1차**\n- 접수: 2026-12-31 16:00 ~ **2027-01-31 15:00** · 신청 `aiinfrahub.kr`\n- 규모: 총 **3,072장** — 장기 B300 744장(최대 12개월), 단기 B200 1,200장·H200 1,128장(최대 3개월)\n- 단위: 과제당 서버 1대(8장) ~ 32대(256장)\n- 비용: 학계·연구계 **무상**(연구결과 공개 필수) · 산업계 자부담(시장가 5~10% 수준, 중소·스타트업 약 38% 인하, 청년기업 50% 추가 할인)\n- 일정: 2월 중 선정 · 현장 설명회 **2027-01-11 13:30 누리꿈스퀘어** · 학계는 연구실(교수)당 1개 프로젝트\n\n---\n\n## 7. 7월 제조 AI 펠로 — 상반기 공고 알림 걸어 두기\n\n- **누가**: 학·석사 졸업생 등 제조 AI 분야 취업을 준비하는 사람\n- **어디서**: KAIST · UNIST · GIST · DGIST (4대 과학기술원)\n- **얼마나**: **12주 제조 AX 교육**(우수자 4주 추가, 최대 16주) · 교육 기간 **월 100만 원**\n- **그다음**: 최대 12개월 취업 연계형 인턴십 — 기업에 첫 6개월 월 200만 원, 이후 6개월 월 100만 원\n- **규모**: 500명 · 제조 AX 마이크로디그리 수여\n- 2027년 중소 제조기업 제조 AI 실무인력은 600명 → 1,600여 명으로 확대 예정\n- **알림 걸기**: 중소벤처기업부 누리집 공고 알림·구독 설정, 4~6월에 '제조 AI 펠로' 검색. 참여 대학·선정 일정·재학생 포함 여부는 상반기 공고로 확정됩니다.\n- 7월 전까지는 **국민내일배움카드 AI 캠퍼스**와 **청년 여성 AX 패키지**로 채우는 순서가 현실적입니다.\n\n---\n\n## 8. 3월 9일 · 3월 10일 — 체크포인트\n\n**3월 9일 개인정보 보호법 AI 개발 특례 (제28조의12~15)**\n- 적법하게 수집한 개인정보를 AI 기술 개발·성능 개선 목적으로 당초 목적 외 이용 가능 (법률 제21910호, 2026-09-08 공포)\n- 요건 세 가지를 모두 갖추고 **개인정보보호위원회 심의·의결**: ① 익명·가명처리로 개발이 어려울 것 ② 대통령령 기준 안전장치 ③ 목적에 공공 이익 증진 또는 이익 보호·사회적 이익 증진\n- 민감정보·고유식별정보 등은 심의 전 **위험요인평가** · 조건 미충족·허위 승인·승인 후 6개월 내 미착수 시 처리 전부 제한\n- 처리방침에 이용 목적·유형을 적고, 보호위가 승인 내용을 공개·사후 감독합니다.\n- 자동 허용이 아닙니다. 시행령 확정본을 3월 9일 전에 확인하세요.\n\n**3월 10일 인공지능 데이터센터 산업 진흥 특별법**\n- 인허가 일괄처리(과기정통부 통합 창구) + **타임아웃제**: 전력계통영향평가 150일, 교통영향평가·건축위원회 심의 90일, 건축허가 40일\n- **비수도권** 신축·증축·전환 **계약전력 50MW 이하** 전력계통영향평가 면제 · 부설주차장 20% 완화 · 특구 지정 근거\n- 50MW 면제 등은 2026-11-20 입법예고된 시행령·시행규칙 제정안 기준입니다. 시행일 전 확정본 확인.\n\n---\n\n## 9. 이미 무료인 AI — 오늘 5분 점검\n\n- **모두의 AI** (`ai4all.go.kr`, 12월 15일 출시): SK텔레콤 에이닷올 · 카카오 톡톡박사 · KT 이음큐브 3개 서비스 공동 브랜드. 통신사와 관계없이 셋 다 사용 가능, **범용 챗봇·공공서비스는 구독료·이용량 제한 없이 무료**(과기정통부 일문일답, 12-14). 기업 특화 기능은 출시 초기 무료 뒤 유료로 바뀔 수 있습니다. 정부는 2027년 이 사업에 2,500억 원 투입 예정(뉴스1 12-31).\n- **정부24 AI국민비서** (12월 23일부터 시범 확대): \"등본 떼줘\", \"내가 받을 수 있는 혜택이 뭐야?\"처럼 말로 민원서류 발급 10종·정보 조회 5종 처리. 문자 6개 언어(한·영·중·일·러·베트남), 음성 2개 언어(한·영). 혜택알리미 연계.\n- **오늘 5분 점검**: ① 모두의 AI에서 '내가 받을 수 있는 혜택' 질문 ② 정부24 AI국민비서에 \"등본 떼줘\" 입력 ③ 고용24에서 국민내일배움카드 잔액 확인 ④ 달력에 1월 4일·1월 31일 15:00 입력.\n\n---\n\n## 10. 확정 vs 확인 필요 (2027-01-01 기준)\n\n| 구분 | 내용 |\n|---|---|\n| 확인된 사실 | 재정경제부 「2027년부터 이렇게 달라집니다」(12.31) 등록 · 고용노동부 국민내일배움카드 개편(12.28) · 과기정통부 GPU 공모 공고(12.31) · 산업은행 특별자금 1월 4일 출시 보도(12.30) · 모두의 AI 12.15 출시 · 정부24 AI국민비서 12.23 확대 |\n| 공고 전·계획 단계 | 제조 AI 펠로(7월 신설 예정, 상반기 공고) · AI 민생 10대(6월~) · 청년 여성 AX 지역별 모집 일정 |\n| 문구가 엇갈림 | 모두의 AI 2027년 예산 2,500억 원은 뉴스1(12.31) 보도 기준 · 국가법령정보센터 법령검색 '7월 전 국민 개통'은 법제처 예산·보도 기준 |\n| 제정안·입법예고 | AIDC 특별법 50MW 이하 면제·타임아웃 기간(2026-11-20 입법예고) · 개인정보 특례 시행령 |\n| 개인차 | AX 패키지 참여촉진수당·교통비·식비 등 세부 지원은 지역별 차이 · GPU 자부담금은 과제별 |\n\n---\n\n## 11. 주의 6가지\n\n1. **시행일과 공고일은 다릅니다** — 7월 제조 AI 펠로, 6월 AI 민생 10대는 상반기 공고·세부 계획이 나와야 참여 방법이 정해집니다.\n2. **지역·과정마다 조건이 다릅니다** — AX 취업지원 패키지는 지역별 모집 인원·일정·대상 연령이 다릅니다. 여성경력온센터·고용24 공고 확인.\n3. **모두의 AI 무료의 경계** — 범용 챗봇·공공서비스는 무료지만, 기업 특화 기능은 출시 초기 무료 뒤 유료로 바뀔 수 있습니다.\n4. **GPU 공모 자부담** — 학계·연구계는 무상이지만 연구결과 공개 의무가 붙습니다. 마감은 1월 31일 오후 3시.\n5. **개인정보 특례는 '자동 허용'이 아님** — 보호위 심의·의결과 요건을 통과해야 하고 조건이 붙습니다.\n6. **AIDC 숫자는 제정안 기준** — 50MW 이하 면제 등은 입법예고안 기준이라 확정 시행령과 다를 수 있습니다.\n\n---\n\n## 12. 자주 묻는 질문 6개\n\n**Q1. 대학생인데 지금 당장 신청할 수 있는 건 뭔가요?**\n국민내일배움카드(15~74세, 5년 300~500만 원)와 지역 여성경력온센터의 청년여성 AX 과정(청년 여성)이 1월부터 모집입니다. 대학원생·연구실이라면 1월 31일 마감인 GPU 공모가 해당됩니다. 제조 AI 펠로는 7월 신설 예정이라 아직 공고가 없습니다.\n\n**Q2. 7월 제조 AI 펠로는 누가 지원하나요?**\n학·석사 졸업생 등 구직자가 대상이고 4대 과학기술원에서 12주(+우수자 4주) 제조 AX 교육과 월 100만 원을 받습니다. 수료 후 최대 12개월 인턴십이 이어집니다. 정확한 자격과 일정은 상반기 공고로 확인하세요.\n\n**Q3. 모두의 AI는 진짜 무제한 무료인가요?**\n범용 챗봇과 공공서비스는 구독료·이용량 제한 없이 무료라고 과기정통부가 밝혔습니다. 다만 기업이 만든 특화 기능은 출시 초기 무료 뒤 유료로 바뀔 수 있습니다. 기능별 무료 여부는 앱 안내를 확인하세요.\n\n**Q4. 3월 9일 개인정보 특례로 내 정보가 바로 AI 학습에 쓰이나요?**\n아닙니다. 기업이 개인정보보호위원회 심의·의결을 받아야 하고, 익명·가명처리로는 개발이 어려울 것, 안전장치, 공익·사회적 이익 등의 요건을 모두 갖춰야 합니다. 처리방침에 목적과 유형을 공개하고 사후 감독도 받습니다.\n\n**Q5. GPU 공모는 대학원생도 되나요?**\n학계·연구계는 무상이고 연구결과 공개가 필수입니다. 학계는 연구실(교수)당 1개 프로젝트로 신청하고, 과제당 서버 1대(8장)~32대(256장)까지 지원합니다. 신청은 aiinfrahub.kr, 마감은 1월 31일 15:00입니다.\n\n**Q6. 1월 안에 꼭 해 둬야 하는 한 가지는?**\n고용24에서 국민내일배움카드 잔액과 'AI 캠퍼스' 과정을 확인하는 것입니다. 여기에 달력에 1월 4일과 1월 31일 15:00을 적어 두면 1월에 열리는 세 창구를 다 챙기게 됩니다.\n\n---\n\n## DM 회신 첫 문구 (복사용)\n\n> 안녕하세요! @aitrenddaily.kr입니다 😊 요청하신 **2027 AI 지원금·수당 캘린더** 보내드려요.\n> ① 30초 요약 표 ② 1월 안에 움직일 3가지 체크리스트 12줄 ③ 신청 전 확인 질문 10개 ④ 월별 일정표 ⑤ 국민내일배움카드 2026→2027 표 ⑥ 확정 vs 확인 필요 ⑦ FAQ 6개가 들어 있습니다.\n> 오늘은 고용24에서 국민내일배움카드 잔액부터 확인해 보세요. 막히면 이 대화에 답장 주세요!\n\n---\n\n*출처: 재정경제부 「2027년부터 이렇게 달라집니다」(2026-12-31) · 고용노동부 보도자료(2026-12-28) · 과기정통부·NIPA 공고(2026-12-31) · 산업은행 보도(2026-12-30) · 성평등가족부·지역 공고(12-31 보도) · 개인정보 보호법(법률 제21910호) · 정책브리핑(2026-11-20) · 과기정통부 보도자료(12-14) · 행안부 보도자료(12-22) · 머니투데이·뉴스1·전자신문(12-31) / 기준일 2027-01-01. 금액·일정은 공고·시행령으로 확정되면 달라질 수 있습니다.*\n\n---\n\n[빈칸 채우기 지시문]\n- 내 상황: {{status}} — {{status}} 입장에서 2027년 AI 지원금·수당 중 지금 신청할 수 있는 것 3개와 마감 날짜·확인처를 표로 정리\n- 관심 분야: {{goal}} — \"{{goal}}\"에 해당하는 사업만 골라 자격 요건·자부담·신청 링크를 한 줄씩\n- 챙길 시기: {{when}} — {{when}}에 문이 열리는 제도만 모아 30일 체크리스트로 만들고, 오늘 할 일 1개를 맨 위에\n- 기준일 2027-01-01 · 재정경제부 「2027년부터 이렇게 달라집니다」(12.31) · 고용노동부(12.28) · 과기정통부(12.31) 기준 · 공고 전 사업은 '공고 전'이라고 표시",
        },
        builder: {
          title: "내 상황·관심 분야·챙길 시기 3칸이면 지금 신청할 것과 마감이 나와요",
          fields: [
            {
              key: "status",
              label: "내 상황",
              placeholder: "예: 대학생·취준생",
              fallback: "대학생·취준생",
              examples: [
                "대학생·취준생",
                "사회초년생",
                "창업 준비생",
              ],
            },
            {
              key: "goal",
              label: "관심 분야",
              placeholder: "예: 국민내일배움카드",
              fallback: "국민내일배움카드",
              examples: [
                "국민내일배움카드",
                "창업 자금",
                "GPU·연구",
              ],
            },
            {
              key: "when",
              label: "챙길 시기",
              placeholder: "예: 1월",
              fallback: "1월",
              examples: [
                "1월",
                "3월",
                "7월",
              ],
            },
          ],
        },
        links: [
          {
            label: "릴스 보기",
            href: "https://www.instagram.com/reel/DhqURchhayz/",
            primary: true,
          },
          {
            label: "고용24",
            href: "https://www.work24.go.kr",
          },
        ],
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
        text: "{{topic}} 주제로 {{audience}}에게 발표할 자료를 만들 거야. 발표 시간은 {{minutes}}이야.\n1) 먼저 목차 4개(문제 → 현황 → 해결 → 기대효과)로 잡아 줘.\n2) 각 목차마다 슬라이드 제목 3개씩, 제목 아래 한 줄 메시지(20자 이내)를 붙여 줘.\n3) 표지 1장 + 목차 1장 + 마무리 1장 포함해서 총 12장으로 맞춰 줘.\n4) 슬라이드에 넣을 숫자는 내가 채울 자리만 [ ]로 비워 둬."
      },
      builder: {
        title: "주제·청중·발표 시간만 넣으면 12장 구성이 나와요",
        fields: [
          { key: "topic", label: "발표 주제", placeholder: "예: 교내 창업지원 제도", fallback: "교내 창업지원 제도", examples: ["교내 창업지원 제도", "우리 동네 상권 분석", "팀 프로젝트 회고"] },
          { key: "audience", label: "청중", placeholder: "예: 1학년 후배 30명", fallback: "1학년 후배 30명", examples: ["1학년 후배 30명", "교수님·심사위원", "투자자"] },
          { key: "minutes", label: "발표 시간", placeholder: "예: 5분", fallback: "5분", examples: ["3분", "5분", "10분"] }
        ]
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
