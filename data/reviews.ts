export interface Review {
  id: string;
  name: string;
  destination: string;
  rating: number;
  date: string;
  comment: string;
  avatar: string;
  travelImage?: string;
}

export const reviews: Review[] = [
  {
    id: 'rev-001',
    name: '김민지',
    destination: '발리',
    rating: 5,
    date: '2024-11-15',
    comment: '정말 최고의 여행이었어요! 리조트도 깨끗하고 직원분들도 친절하셨습니다. 특히 할인 혜택이 커서 부담 없이 다녀올 수 있었어요. 친구들에게도 추천했습니다!',
    avatar: 'https://i.pravatar.cc/150?img=1',
    travelImage: 'https://placehold.co/800x600/009e9e/white?text=Bali',
  },
  {
    id: 'rev-002',
    name: '박준서',
    destination: '도쿄',
    rating: 5,
    date: '2024-11-10',
    comment: '친구들이랑 도쿄 여행 다녀왔는데 그룹 할인 덕분에 가격이 정말 착했어요. JR 패스도 포함되어 있어서 교통비 걱정 없이 여행할 수 있었습니다. 다음엔 오사카도 가보고 싶네요!',
    avatar: 'https://i.pravatar.cc/150?img=12',
    travelImage: 'https://placehold.co/800x600/009e9e/white?text=Tokyo',
  },
  {
    id: 'rev-003',
    name: '이서연',
    destination: '파리',
    rating: 5,
    date: '2024-11-05',
    comment: '꿈에 그리던 파리 여행! 박물관 패스가 포함되어 있어서 루브르, 오르세 미술관 등을 여유롭게 관람할 수 있었어요. 호텔 위치도 좋았고, 24시간 고객지원 덕분에 안심하고 여행했습니다.',
    avatar: 'https://i.pravatar.cc/150?img=5',
    travelImage: 'https://placehold.co/800x600/009e9e/white?text=Paris',
  },
  {
    id: 'rev-004',
    name: '최현우',
    destination: '다낭',
    rating: 4.5,
    date: '2024-10-28',
    comment: '가족들과 함께 다녀온 다낭 여행! 아이들도 정말 좋아했어요. 특히 호이안 야시장이 인상 깊었습니다. 조금 더 여유로운 일정이었으면 더 좋았을 것 같아요.',
    avatar: 'https://i.pravatar.cc/150?img=13',
    travelImage: 'https://placehold.co/800x600/009e9e/white?text=Danang',
  },
  {
    id: 'rev-005',
    name: '정수진',
    destination: '제주도',
    rating: 5,
    date: '2024-10-20',
    comment: '국내 여행이지만 해외 못지않게 만족스러웠어요. 올레길 트레킹도 하고, 맛집 투어도 하고... 렌터카가 포함되어 있어서 편하게 이동할 수 있었습니다. 제주 또 가고 싶어요!',
    avatar: 'https://i.pravatar.cc/150?img=9',
    travelImage: 'https://placehold.co/800x600/009e9e/white?text=Jeju',
  },
  {
    id: 'rev-006',
    name: '강태현',
    destination: '푸켓',
    rating: 5,
    date: '2024-10-15',
    comment: '스노클링 정말 재밌었어요! 에메랄드빛 바다에서 형형색색 물고기들을 직접 볼 수 있었습니다. 액티비티 쿠폰으로 추가 체험도 할 수 있어서 좋았어요. 강력 추천합니다!',
    avatar: 'https://i.pravatar.cc/150?img=14',
    travelImage: 'https://placehold.co/800x600/009e9e/white?text=Phuket',
  },
  {
    id: 'rev-007',
    name: '윤지혜',
    destination: '뉴욕',
    rating: 4.5,
    date: '2024-10-08',
    comment: '처음 가본 뉴욕이었는데 시티 패스 덕분에 유명한 관광지를 다 돌아볼 수 있었어요. 브로드웨이 뮤지컬도 정말 감동적이었습니다. 물가가 비싼 게 좀 아쉽긴 했지만 전반적으로 만족해요!',
    avatar: 'https://i.pravatar.cc/150?img=10',
    travelImage: 'https://placehold.co/800x600/009e9e/white?text=NewYork',
  },
  {
    id: 'rev-008',
    name: '임도훈',
    destination: '스위스',
    rating: 5,
    date: '2024-10-01',
    comment: '알프스의 웅장함에 압도당했습니다. 융프라우 정상에서 본 풍경은 평생 잊지 못할 것 같아요. 스위스 패스로 기차 여행도 실컷 했습니다. 비용이 좀 있지만 그만한 가치가 있어요!',
    avatar: 'https://i.pravatar.cc/150?img=15',
    travelImage: 'https://placehold.co/800x600/009e9e/white?text=Switzerland',
  },
];
