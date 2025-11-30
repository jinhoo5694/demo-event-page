# 20-30대 여행 상품 이벤트 페이지

Next.js 15 + TypeScript + Tailwind CSS로 제작된 여행 이벤트 랜딩 페이지입니다.

## 시작하기

### 1. 패키지 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

### 3. 폰트 설정 (선택사항)
`public/fonts/` 폴더에 Pretendard 폰트 파일을 추가하세요.
- 다운로드: https://github.com/orioncactus/pretendard/releases

필요한 파일:
- Pretendard-Regular.woff2
- Pretendard-Medium.woff2
- Pretendard-SemiBold.woff2
- Pretendard-Bold.woff2

## 프로젝트 구조

```
DEMO-EVENT-PAGE/
├── app/                  # Next.js App Router
│   ├── layout.tsx       # 루트 레이아웃
│   ├── page.tsx         # 메인 페이지
│   └── globals.css      # 전역 스타일
├── components/          # 재사용 가능한 컴포넌트
├── sections/           # 페이지 섹션 컴포넌트
├── data/               # 정적 데이터
├── hooks/              # 커스텀 훅
├── utils/              # 유틸리티 함수
├── public/             # 정적 파일
│   ├── images/         # 이미지
│   └── fonts/          # 폰트 파일
├── PRD.md              # 제품 요구사항 문서
└── task.md             # 개발 태스크 목록
```

## 기술 스택

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: Pretendard (로컬 폰트)

## 주요 기능

- 히어로 섹션 (카운트다운 타이머)
- 여행 상품 리스트 (필터링/정렬)
- 특가 혜택 안내
- 고객 후기
- FAQ
- 신청/예약 폼
- 소셜 공유 기능

## 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 린트 실행
npm run lint
```

## 배포

Vercel을 사용한 배포를 권장합니다:

```bash
vercel
```

## 문서

- [PRD.md](./PRD.md) - 제품 요구사항 문서
- [task.md](./task.md) - 개발 태스크 체크리스트
