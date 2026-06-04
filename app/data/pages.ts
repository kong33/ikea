// ─────────────────────────────────────────────────────────────────────────────
// Magazine Content Configuration
//
// Edit this file to change photos, text, and layout templates for each page.
//
// Available templates:
//   'cover'              → Full-bleed cover with large title
//   'article-text-left'  → Text column on left, hero image on right
//   'article-text-right' → Hero image on left, text column on right
//   'full-bleed'         → Single full-page image with optional overlay text
//   'photo-grid-2'       → Two photos stacked or side by side
//   'photo-grid-3'       → Three-photo arrangement
//   'photo-grid-4'       → Four-photo grid
//   'article-multi'      → Editorial text + 2–3 photos
//   'back-cover'         → Clean back cover
//   'endpaper'           → Decorative blank endpaper (front/back)
//
// Images: Place your photos in /public/images/ and reference as '/images/xxx.jpg'
// ─────────────────────────────────────────────────────────────────────────────

export type MagazineImage = {
  src: string;
  alt: string;
  caption?: string;
  photographer?: string;
};

export type PageContent = {
  category?: string;
  title?: string;
  subtitle?: string;
  author?: string;
  location?: string;
  intro?: string;
  body?: string[];
  pullQuote?: string;
  tagline?: string;
  issueLabel?: string;
  magazineTitle?: string;
  // Cover annotations — edit these to change the handwritten callout text
  annotation1?: string;
  annotation2?: string;
};

export type PageTemplate =
  | "cover"
  | "article-text-left"
  | "article-text-right"
  | "full-bleed"
  | "photo-grid-2"
  | "photo-grid-3"
  | "photo-grid-4"
  | "article-multi"
  | "article-photo-top"
  | "article-editorial"
  | "photo-caption"
  | "back-cover"
  | "endpaper"
  | "scrapbook";

export type PageConfig = {
  id: string;
  template: PageTemplate;
  content: PageContent;
  images?: MagazineImage[];
  pageNumber?: number;
  bgColor?: string;
};

// ─────────────────────────────────────────────────────────────────────────────
// MAGAZINE PAGES — edit the arrays below to customize each page
// ─────────────────────────────────────────────────────────────────────────────

export const magazinePages: PageConfig[] = [
  // ── PAGE 1: Cover ──────────────────────────────────────────────────────────
  {
    id: "cover",
    template: "cover",
    content: {
      magazineTitle: "IDEA",
      subtitle: "내가 만드는 집, 집이 만드는 나.",
      issueLabel: "No. 0 · 2026",
      category: "김가은이 공간을 구성한 아이디어에 대한 이야기",
      tagline: "Välkommen hem!",
      // Handwritten-style annotation callouts on the photo
      annotation1: "",
      annotation2: "",
    },
    images: [
      {
        src: "/cover.png",
        alt: "Cover interior shot",
      },
    ],
  },

  // ── PAGE 2: Living Room — Left (text) ────────────────────────────────────
  {
    id: "living-room-left",
    template: "article-editorial",
    content: {
      category: "LIVING ROOM",
      title: "아늑하지만 탁 트인",
      location: "고양시 | 8:00 AM | 선선한 아침",
      intro:
        "내가 좋아하는 것들로 가득 채운 거실. **자연, 따뜻함 그리고 센스**",
      body: [
        "8시 기상 후 가장 먼저 __커튼을 치고 식물들에게 햇살을 선물__해요. 거실은 우리 집에서 가장 채광이 좋은 공간이자, 발리 스타일 플랜테리어로 가장 공을 들인 곳이에요.",
        "베이지와 그린의 조합은 필승 공식. 베이지 톤의 우든 체어로 푸른 식물들 사이 감성을 더했어요. __허리를 숙여 물을 주지 않아도 되어 편리해요.__",
        "표지에 있던 멋진 거실은 스웨덴에서 교환학생으로 지내던 시절, 친구 집을 놀러가서 찍은 사진이에요. 공간에 대한 그들의 애정을 엿볼 수 있어요.",
        "__스웨덴의 라이프 스타일을 경험한 6개월은 집에 대한 나의 모든 관점을 바꾸어 놨어요.__"
      ],
      pullQuote: "\"사랑하는 사람들과 함께, \n멋지지만 심플하게, \n투자는 망설이지말고 \n합리적으로\"",
    },
    images: [
      {
        src: "/living-room.jpeg",
        alt: "선물 받은 아스파라거스와 괴마옥",
        caption: "선물 받은 아스파라거스와 괴마옥",
      },
    ],
    pageNumber: 2,
  },

  // ── PAGE 3: Living Room — Right (photos) ────────────────────────────────
  {
    id: "living-room-right",
    template: "photo-caption",
    content: {
      category: "LIVING ROOM",
      title: "공간 속 작은 이야기",
      body: [
        "5년간 함께한 고사리 화분들. \n**매주 토요일, 물을 주며 돌아보는 나의 한 주.**",
        "인도네시아 가족 여행 기념품인 \n라탄 바구니에 담은 이오난사 \n— **여행을 추억하는 또 다른 방법.**",
        "발코니 없는 집에서 **티타임을 즐기는 나만의 방법** \n- 창가 미니 테이블.",
      ],
    },
    images: [
      {
        src: "/living-room1.png",
        alt: "5년간 함께한 고사리 식구들",
        caption: "5년간 함께한 고사리 식구들",
      },
      {
        src: "/living-room2.jpg",
        alt: "라탄 바구니와 이오난사",
        caption: "라탄 바구니와 이오난사",
      },
      {
        src: "/living-room3.jpg",
        alt: "미니 나무 테이블",
        caption: "미니 나무 테이블",
      },
    ],
    pageNumber: 3,
  },

  // ── PAGE 4: Full-bleed hero ───────────────────────────────────────────────
  {
    id: "bedroom-hero",
    template: "full-bleed",
    content: {
      category: "WORKING & SLEEPING ROOM",
      title: "통통튀지만 조화로운",
      subtitle: "다채로운 매력과 휴식을 위한 포근함이 공존하는 공간",
    },
    images: [
      {
        src: "/my-room2.jpeg",
        alt: "침실 전경",
      },
    ],
    pageNumber: 4,
  },

  // ── PAGE 5: Bedroom detail ────────────────────────────────────────────────
  {
    id: "bedroom-detail",
    template: "article-text-right",
    content: {
      category: "BEDROOM & WORKING ROOM",
      title: "내 방",
      intro: "고양시  |  9:00 AM |  모닝 커피와 함께 업무 시작",
      body: [
        "말 그대로 밤낮 온 종일, 공부와 업무를 하는 공간이자 수면을 취하는 공간.",
        "공간 분리를 안 하니 __낮에도 매번 침대로 회귀하는 나를 발견!__ 불상사를 방지하기 위해 나무 책장으로 __작업 공간과 휴식 공간을 분리__하기로 했답니다.",
        "집에서 업무를 할 때의 가장 큰 문제는 __공간에 대한 지루함__인 것 같아요. 차곡차곡 모은 상관 없는 소품들이지만 어우러지게 배치하고 바꿔주면 매일매일 새로운 느낌을 주는 공간이 완성됩니다."
      ],
      pullQuote: "\"여기서 가장 소중한 건 뭐든 잘 만드는 아빠표 원목 책상 세트\"",
    },
    images: [
      {
        src: "/my-room.png",
        alt: "내 방 디테일",
        caption: "",
      },
    ],
    pageNumber: 5,
  },

  // ── PAGE 6: 내 방 이모저모 ────────────────────────────────────────────────
  {
    id: "my-room-misc",
    template: "scrapbook",
    content: {
      category: "MY ROOM",
      title: "내 방 이모저모",
      body: [
        "자주 바꾸는 사진과 포스터들.\n 이번엔 여름에 어울리는 \n청포도 엽서를 장만했어요.",
        "버섯을 편식하지만\n 버섯 모양 조명은 좋아하는 편.\n 오렌지 포인트 컬러로 \n단조로운 책상에 포인트!",
      ],
    },
    images: [
      {
        src: "/my-room-detail1.jpeg",
        alt: "포스터 & 사진",
        caption: "책상 위 포스터 & 사진 코너",
      },
      {
        src: "/my-room-detail2.jpg",
        alt: "책상 한 켠 조명 zone",
        caption: "책상 한 켠 조명 zone",
      },
    ],
    pageNumber: 6,
  },

  // ── PAGE 7: Four-photo grid ──────────────────────────────────────────────
  {
    id: "details",
    template: "photo-grid-4",
    content: {
      category: "DETAILS",
      title: "작은 추억거리들",
      body: [
        "...",
      ],
    },
    images: [
      {
        src: "/my-room1.jpg",
        alt: "망고 그림",
        caption: "내가 그린 망고 그림. 디자이너가 되고싶던 어린 시절 꿈",
      },
      {
        src: "/my-room4.jpeg",
        alt: "귀여운 달력",
        caption: "생일 선물로 받은 귀여운 달력. 매일 아침 새 날짜로 갈아끼는 재미",
      },
      {
        src: "/my-room3.jpg",
        alt: "커피잔 세트",
        caption: "스웨덴 벼룩시장에서 사온 커피잔 세트. 커피를 마실 때 마다 떠오르는 스웨덴의 크리스마스!",
      },
      {
        src: "/my-room5.png",
        alt: "피아노",
        caption: "스트레스를 많이 받을 때면 쳐보는 피아노. 안칠 때는 잡동사니를 올려두는 선반이 된다. ",
      },
    ],
    pageNumber: 7,
  },

  // ── PAGE 8: Kitchen ──────────────────────────────────────────────────────
  {
    id: "kitchen",
    template: "article-editorial",
    content: {
      category: "KITCHEN",
      title: "함께 먹고\n함께 웃는",
      location: "고양시 | 1:00 PM | 냄비 끓는 소리",
      intro: "가족이 모이는 곳, 고소한 냄새가 집을 채우는 곳. ",
      body: [
        "냄비 뚜껑이 달그락거리는 소리, 설거지하라고 잔소리 하는 엄마 — __주방은 가장 시끄럽고, 가장 따뜻한 공간__이에요. ",
        "누군가가 나를 아끼는지 알아챌 수 있는 방법은 어떤 게 있을까요?",
        "__저는 애정을 가장 잘 확인할 수 있는 방법 중 하나가 요리라고 생각하는데요__, 요리를 먹을 상대가 건강하길 바라며 재료를 고르고, 그의 취향에 맞게 간을 하잖아요.",
        "우리 가족의 애정을 가장 잘 느낄 수 있는 공간이라 주방이 좋아요.",
       
      ],
      pullQuote: "\"식사를 함께 하는 것,\n그게 우리 가족의\n러브랭귀지\"",
    },
    images: [
      {
        src: "/kitchen.jpeg",
        alt: "주방",
        caption:  "다채로운 한식이 더욱 돋보이도록 선택한 하얀 대리석 식탁",
      },
    ],
    pageNumber: 8,
  },

  // ── PAGE 9: Family favorite space ────────────────────────────────────────
  {
    id: "family-fav",
    template: "article-photo-top",
    content: {
      category: "FAMILY SPACE",
      title: "우리 가족의 최애 공간",
      location: "고양시 | 8:00 PM | 소파 앞으로 집합",
      intro: "어디든 김씨네가 모이면 그곳이 최애 공간이 됩니다. 굳이 고른다면, 역시 거실 소파 앞.",
      body: [
        "주말 저녁, 각자 방에 있던 가족이 소파로 하나둘 모여들어요. 유튜브를 보며 배가 찢어지게 웃고, 과자 봉지가 돌아다니고, 반쯤 잠든 사람도 있어요.",
        "__네 식구가 편하게 누워도 충분히 넉넉한 소파를 원했어요.__ 등받이와 팔걸이를 밀면 더 넓은 공간이 나오는 우리집 트랜스포머 소파",
      ],
      pullQuote: "\"훌륭한 공간의 완성은\n사랑하는 사람들\"",
    },
    images: [
      {
        src: "/my-room5.jpg",
        alt: "가족 공간",
        caption: "트랜스포머 소파에서 저녁을 즐기는 우리",
      },
    ],
    pageNumber: 9,
  },

  // ── PAGE 10: Back Cover ──────────────────────────────────────────────────
  {
    id: "back-cover",
    template: "back-cover",
    content: {
      magazineTitle: "HOME IDEA",
      tagline: "모든 공간은 사연을 갖고있다.",
      issueLabel: "No. 0 · 2026",
    },
    pageNumber: 10,
  },

];
