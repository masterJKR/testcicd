export const categories = [
  "공구",
  "캠핑",
  "생활가전",
  "취미·스포츠",
  "육아용품",
] as const;

export type Category = (typeof categories)[number];
export type ItemStatus = "대여 가능" | "대여 중";

export interface Item {
  id: number;
  name: string;
  category: Category;
  description: string;
  dailyPrice: number;
  status: ItemStatus;
  neighborhood: string;
  owner: string;
  icon: string;
  color: string;
}

export const sampleItems: Item[] = [
  {
    id: 1,
    name: "충전식 전동드릴 세트",
    category: "공구",
    description: "가벼운 조립부터 선반 설치까지, 비트 여러 종류 함께 드려요.",
    dailyPrice: 3000,
    status: "대여 가능",
    neighborhood: "연남동",
    owner: "민수",
    icon: "drill",
    color: "mint",
  },
  {
    id: 2,
    name: "2인용 경량 캠핑 텐트",
    category: "캠핑",
    description: "설치가 간편하고 비 오는 날에도 걱정 없는 텐트예요.",
    dailyPrice: 8000,
    status: "대여 가능",
    neighborhood: "성산동",
    owner: "지은",
    icon: "tent",
    color: "peach",
  },
  {
    id: 3,
    name: "스팀 물걸레 청소기",
    category: "생활가전",
    description: "바닥을 보송하게 관리하기 좋아요. 패드 여분도 있어요.",
    dailyPrice: 5000,
    status: "대여 중",
    neighborhood: "망원동",
    owner: "수진",
    icon: "cleaner",
    color: "blue",
  },
  {
    id: 4,
    name: "접이식 캠핑 테이블",
    category: "캠핑",
    description: "가볍게 접어 차에 쏙, 주말 피크닉에 딱 좋아요.",
    dailyPrice: 4000,
    status: "대여 가능",
    neighborhood: "연희동",
    owner: "현우",
    icon: "table",
    color: "lavender",
  },
  {
    id: 5,
    name: "밸런스 바이크",
    category: "육아용품",
    description: "처음 자전거를 배우는 아이에게 추천해요. 3~5세용입니다.",
    dailyPrice: 6000,
    status: "대여 가능",
    neighborhood: "망원동",
    owner: "예린",
    icon: "bike",
    color: "yellow",
  },
  {
    id: 6,
    name: "미니 빔프로젝터",
    category: "생활가전",
    description: "집에서 작은 영화관을 만들어 보세요. HDMI 케이블 포함.",
    dailyPrice: 7000,
    status: "대여 중",
    neighborhood: "합정동",
    owner: "도윤",
    icon: "projector",
    color: "pink",
  },
  {
    id: 7,
    name: "요가 매트 & 블록",
    category: "취미·스포츠",
    description: "미끄럼 방지 매트와 코르크 블록 2개를 함께 빌려드려요.",
    dailyPrice: 2000,
    status: "대여 가능",
    neighborhood: "서교동",
    owner: "하늘",
    icon: "yoga",
    color: "green",
  },
  {
    id: 8,
    name: "무선 글루건",
    category: "공구",
    description: "간단한 수리나 만들기에 편리해요. 글루스틱도 넉넉합니다.",
    dailyPrice: 1500,
    status: "대여 가능",
    neighborhood: "연남동",
    owner: "정우",
    icon: "glue",
    color: "orange",
  },
  {
    id: 9,
    name: "아기 식탁 의자",
    category: "육아용품",
    description: "높이 조절이 가능하고 안전벨트가 있어 편하게 사용할 수 있어요.",
    dailyPrice: 3500,
    status: "대여 가능",
    neighborhood: "망원동",
    owner: "나래",
    icon: "chair",
    color: "mint",
  },
  {
    id: 10,
    name: "배드민턴 라켓 2개",
    category: "취미·스포츠",
    description: "가벼운 주말 운동에 좋아요. 셔틀콕도 함께 드려요.",
    dailyPrice: 2500,
    status: "대여 중",
    neighborhood: "성산동",
    owner: "태호",
    icon: "racket",
    color: "blue",
  },
];
