# 여행 상품 이벤트 페이지 개발 태스크

## 프로젝트 설정

### 1. 초기 환경 구성
- [x] Next.js 프로젝트 초기화
- [x] TypeScript 설정
- [x] Tailwind CSS 설치 및 설정
- [ ] ESLint, Prettier 설정
- [x] Git 저장소 초기화 및 .gitignore 설정

### 2. 프로젝트 구조 생성
- [x] 폴더 구조 설정
  - `/components` - 재사용 가능한 컴포넌트
  - `/sections` - 페이지 섹션 컴포넌트
  - `/data` - 여행 상품 데이터
  - `/hooks` - 커스텀 훅
  - `/utils` - 유틸리티 함수
  - `/public` - 이미지 및 정적 자산

### 3. 디자인 시스템 설정
- [x] Tailwind 커스텀 색상 정의
  - Primary: 청록색 계열 (#009e9e)
  - Secondary: 오렌지 계열 (#ff9800)
  - Neutral: 화이트/그레이
- [x] 타이포그래피 설정 (Pretendard 폰트)
- [x] 반응형 브레이크포인트 확인
- [x] 공통 애니메이션 키프레임 정의

## 핵심 컴포넌트 개발

### 4. 공통 컴포넌트
- [x] Button 컴포넌트 (Primary, Secondary, Outline)
- [x] Card 컴포넌트
- [x] Badge 컴포넌트 (할인율, NEW 등)
- [x] Input 컴포넌트 (Form용)
- [x] Modal/Dialog 컴포넌트
- [x] Loading Spinner (Button에 포함)
- [ ] Icon 컴포넌트 (SVG 아이콘)

### 5. 히어로 섹션 (Hero Section)
- [x] 풀스크린 배경 이미지 레이아웃
- [x] 메인 헤드라인 및 서브 카피
- [x] CTA 버튼 구현
- [x] 카운트다운 타이머 구현
  - [x] 남은 시간 계산 로직
  - [x] 실시간 업데이트 (useEffect)
  - [x] 종료 시 처리
- [x] 스크롤 다운 인디케이터
- [x] 반응형 레이아웃 (모바일/태블릿/데스크톱)
- [x] useCountdown 커스텀 훅 생성
- [x] Favicon 및 앱 아이콘 추가 (SVG 형식)

### 6. 여행 상품 리스트 섹션
- [x] 여행 상품 데이터 구조 설계 (data/types.ts)
- [x] 데모 여행 상품 데이터 생성 (12개 상품, Unsplash 이미지)
  - 동남아시아 3개, 유럽 2개, 일본 2개, 국내 2개, 미주 2개, 오세아니아 1개
- [x] TravelCard 컴포넌트
  - [x] 이미지 (Next.js Image - lazy loading 자동)
  - [x] 여행지명 및 설명
  - [x] 가격 표시 (원가 취소선, 할인가 강조)
  - [x] 뱃지 표시 (인기, 신상품, 할인율)
  - [x] 포함 사항 아이콘 (최대 3개 표시)
  - [x] Hover 애니메이션 (scale & shadow)
  - [x] 평점 및 리뷰 수 표시
  - [x] 출발일 표시
- [x] 필터링 기능
  - [x] 지역별 필터 (전체, 동남아, 유럽, 일본, 국내, 미주, 오세아니아)
  - [x] 가격대별 필터 (내부 로직 구현)
  - [x] 여행 타입별 필터 (휴양, 액티비티, 문화탐방, 도시여행, 자연)
  - [x] 필터 상태 관리 (useState)
  - [x] 필터 적용 로직 (useMemo 최적화)
- [x] 정렬 기능
  - [x] 인기순 정렬
  - [x] 가격 낮은순/높은순
  - [x] 최신순
  - [x] 드롭다운 UI
- [x] 그리드 레이아웃 (반응형: 1열->2열->3열)
- [x] "더보기" 버튼 (6개씩 표시)
- [x] 검색 결과 없음 UI

### 7. 특가 혜택 섹션
- [x] BenefitCard 컴포넌트
- [x] 아이콘 + 제목 + 설명 + 하이라이트 레이아웃
- [x] 혜택 목록 (8개)
  - [x] 얼리버드 할인 (최대 30% 추가 할인)
  - [x] 그룹 할인 (3인 이상 1인당 10만원)
  - [x] 무료 업그레이드 (선착순 100명)
  - [x] 액티비티 쿠폰 (최대 20만원 상당)
  - [x] 무이자 할부 (최대 12개월)
  - [x] 안심 보험 (여행자 보험 무료)
  - [x] 웰컴 기프트 (전원 증정)
  - [x] 24시간 고객지원 (연중무휴)
- [x] 그리드 레이아웃 (모바일 1열, 태블릿 2열, 데스크톱 4열)
- [x] 애니메이션 효과 (fadeIn, hover 시 상승 & 확대)
- [x] SVG 아이콘 직접 구현
- [x] 주의사항 안내문구 추가

### 8. 고객 후기 섹션
- [x] StarRating 컴포넌트
  - [x] 5점 만점 별점 표시
  - [x] 반 별점 지원 (예: 4.5점)
  - [x] 3가지 크기 (sm, md, lg)
  - [x] 숫자 표시 옵션
- [x] 후기 데이터 생성 (8개의 실제 후기)
  - [x] 프로필 이미지 (Pravatar API)
  - [x] 여행지 사진 (Unsplash)
- [x] ReviewCard 컴포넌트
  - [x] 고객 프로필 이미지 (아바타)
  - [x] 이름 및 여행지
  - [x] 별점 표시 (StarRating 컴포넌트)
  - [x] 후기 텍스트 (4줄 제한)
  - [x] 여행 사진
  - [x] 작성 날짜 표시
  - [x] 인용 아이콘
- [x] 캐러셀/슬라이더 구현
  - [x] 자동 슬라이드 (5초 간격)
  - [x] 마우스 호버 시 일시정지
  - [x] 좌우 네비게이션 버튼
  - [x] 인디케이터 (점)
  - [x] 부드러운 슬라이드 애니메이션
- [x] 반응형: 모바일 1개, 태블릿 2개, 데스크톱 3개씩 표시
- [x] 통계 정보 표시 (평균 평점, 총 후기, 만족도)

### 9. FAQ 섹션
- [x] FAQ 데이터 구조 (category 포함)
- [x] FAQ 데이터 생성 (10개 항목)
  - [x] 예약/변경 (4개): 예약 방법, 최소 인원, 얼리버드, 일정 변경
  - [x] 결제/할인 (2개): 결제 수단, 그룹 할인
  - [x] 취소/환불 (1개): 취소 수수료 정책
  - [x] 일반사항 (3개): 여행자 보험, 비자, 긴급 지원
- [x] Accordion 컴포넌트
  - [x] 열기/닫기 토글 기능
  - [x] 부드러운 expand/collapse 애니메이션 (높이 자동 계산)
  - [x] 아이콘 회전 효과 (180도)
  - [x] hover 효과
  - [x] 줄바꿈 지원 (whitespace-pre-line)
- [x] FAQSection 컴포넌트
  - [x] 카테고리 필터 (전체, 예약/변경, 결제/할인, 취소/환불, 일반사항)
  - [x] 첫 번째 아코디언 기본 열림
  - [x] 순차 fadeIn 애니메이션
  - [x] 고객센터 연락처 CTA

### 10. 신청/예약 폼 섹션
- [x] BookingFormSection 컴포넌트
- [x] 입력 필드
  - [x] 이름 (required)
  - [x] 연락처 (required, 정규식 유효성 검사)
  - [x] 이메일 (required, 정규식 유효성 검사)
  - [x] 희망 여행지 (드롭다운)
  - [x] 인원 (select: 1-10명)
  - [x] 출발 희망일 (date picker, 과거 날짜 불가)
  - [x] 추가 요청사항 (textarea)
- [x] 폼 유효성 검사
  - [x] 필수 필드 체크
  - [x] 이메일 형식 체크 (정규식)
  - [x] 전화번호 형식 체크 (010-XXXX-XXXX)
  - [x] 실시간 에러 메시지 표시
  - [x] 입력 시 에러 자동 제거
- [x] 제출 처리
  - [x] 로딩 상태 표시 (Button loading prop)
  - [x] 성공 메시지 (fadeIn 애니메이션)
  - [x] 폼 초기화
  - [x] 3초 후 자동 메시지 제거
- [x] 개인정보 수집 동의 안내문구
- [x] CTA 버튼 (전체 너비)

### 11. Footer 컴포넌트
- [x] Footer 컴포넌트 생성
- [x] 회사 정보 및 소개
- [x] 소셜 미디어 링크 (Instagram, Facebook, YouTube)
- [x] 빠른 링크 (여행 상품, 이벤트, 후기, 공지사항)
- [x] 고객 지원 (FAQ, 예약 조회, 취소/환불, 이용약관)
- [x] 연락처 (전화번호, 이메일, 운영시간)
- [x] Copyright 및 데모 안내

### 12. 페이지 통합
- [x] 모든 섹션을 app/page.tsx에 통합
  - [x] HeroSection
  - [x] PackagesSection
  - [x] BenefitsSection
  - [x] ReviewsSection
  - [x] FAQSection
  - [x] BookingFormSection
  - [x] Footer
- [x] Smooth scroll 설정 (globals.css)
- [x] 섹션 간 부드러운 전환

### 13. 소셜 공유 기능 (선택사항)
- [ ] ShareButton 컴포넌트
- [ ] 공유 플랫폼
  - [ ] 카카오톡 공유 (Kakao SDK)
  - [ ] 페이스북 공유
  - [ ] 트위터 공유
  - [ ] URL 복사
- [ ] Open Graph 메타 태그 설정
- [ ] 공유 시 인센티브 안내 모달

## 추가 기능

### 14. 애니메이션 및 인터랙션
- [x] Tailwind 기본 애니메이션
  - [x] Fade in (fadeIn keyframe)
  - [x] Slide up (slideUp keyframe)
  - [x] Scale in (scaleIn keyframe)
- [x] 버튼 Hover/Active 효과 (active:scale-95)
- [x] 카드 Hover 효과 (scale, shadow)
- [x] 순차 애니메이션 (animationDelay)
- [ ] 추가 라이브러리 (Framer Motion 또는 GSAP)
- [ ] Parallax 효과 (히어로 섹션)
- [ ] 페이지 로드 애니메이션

### 15. 성능 최적화
- [x] 이미지 최적화
  - [x] Next.js Image 컴포넌트 사용 (모든 이미지)
  - [x] Lazy loading 자동 구현
  - [x] Responsive images (sizes prop)
- [x] useMemo로 필터링/정렬 최적화
- [ ] WebP 포맷 적용 (선택사항)
- [ ] 코드 스플리팅
  - [ ] Dynamic import 활용
  - [ ] 컴포넌트 지연 로딩
- [ ] 폰트 최적화
  - [ ] next/font 사용
  - [ ] Font subset

### 14. SEO 최적화
- [ ] 메타 태그 설정
  - [ ] title, description
  - [ ] Open Graph 태그
  - [ ] Twitter Card
- [ ] Structured Data (JSON-LD)
  - [ ] Event 스키마
  - [ ] Product 스키마
- [ ] Sitemap 생성
- [ ] robots.txt

### 15. 분석 도구 연동
- [ ] Google Analytics 설정
- [ ] 이벤트 트래킹
  - [ ] CTA 버튼 클릭
  - [ ] 상품 카드 클릭
  - [ ] 폼 제출
  - [ ] 공유 버튼 클릭
- [ ] Facebook Pixel (선택사항)

## 테스트 및 QA

### 16. 반응형 테스트
- [ ] 모바일 (375px, 414px)
- [ ] 태블릿 (768px, 1024px)
- [ ] 데스크톱 (1280px, 1920px)
- [ ] 다양한 브라우저 (Chrome, Safari, Firefox, Edge)

### 17. 기능 테스트
- [ ] 카운트다운 타이머 작동
- [ ] 필터링/정렬 기능
- [ ] 폼 제출 및 유효성 검사
- [ ] 소셜 공유 기능
- [ ] 모든 링크 및 버튼 작동
- [ ] 애니메이션 부드러움

### 18. 접근성 테스트
- [ ] 키보드 네비게이션
- [ ] ARIA 레이블 확인
- [ ] 색상 대비 검사
- [ ] 스크린 리더 테스트

### 19. 성능 테스트
- [ ] Lighthouse 점수 확인
  - Performance: 90+
  - Accessibility: 90+
  - Best Practices: 90+
  - SEO: 90+
- [ ] Core Web Vitals
  - LCP < 2.5s
  - FID < 100ms
  - CLS < 0.1

## 배포

### 20. 배포 준비
- [ ] 환경변수 설정
- [ ] 빌드 테스트
- [ ] 에러 로깅 설정
- [ ] 도메인 연결 (선택사항)

### 21. 배포 실행
- [ ] Vercel 또는 Netlify 배포
- [ ] 프로덕션 환경 테스트
- [ ] 분석 도구 작동 확인

## 콘텐츠 작업

### 22. 콘텐츠 준비
- [ ] 여행 상품 데이터 입력 (최소 12개)
- [ ] 고퀄리티 이미지 수집/제작
- [ ] 카피라이팅
  - [ ] 히어로 섹션 헤드라인
  - [ ] 각 섹션 제목 및 설명
  - [ ] CTA 버튼 문구
- [ ] FAQ 작성
- [ ] 고객 후기 작성

## 런칭 후

### 23. 모니터링
- [ ] Google Analytics 데이터 확인
- [ ] 전환율 추적
- [ ] 사용자 피드백 수집
- [ ] 버그 수정

### 24. A/B 테스트 (선택사항)
- [ ] CTA 버튼 문구 테스트
- [ ] 히어로 이미지 테스트
- [ ] 가격 표시 방식 테스트

## 추가 개선 사항 (Phase 2)

- [ ] 상품 상세 페이지
- [ ] 장바구니 기능
- [ ] 위시리스트
- [ ] 실시간 채팅 상담
- [ ] 다국어 지원
- [ ] 다크 모드
