# 이미지 파일 가이드

이 폴더에는 이벤트 페이지에서 사용되는 이미지 파일들을 저장합니다.

## 필요한 이미지

### 1. 히어로 섹션 배경 이미지
- **파일명**: `hero-bg.jpg`
- **권장 크기**: 1920x1080px 이상
- **설명**: 히어로 섹션의 배경으로 사용됩니다
- **컨셉**: 여행, 휴양지, 항공기, 또는 여행가방 등
- **색감**: 밝고 생동감 있는 이미지 권장

### 현재 상태
- 여행 상품 카드 이미지: Unsplash API 사용 (실제 이미지)
- 후기 아바타: Pravatar API 사용 (실제 프로필)
- 후기 여행 사진: Unsplash API 사용 (실제 이미지)
- 히어로 배경: 로컬 이미지 필요 (`hero-bg.jpg`)

## hero-bg.jpg 추가 방법

### 방법 1: 무료 이미지 다운로드
1. [Unsplash](https://unsplash.com) 방문
2. "travel" 또는 "vacation" 검색
3. 마음에 드는 이미지 다운로드
4. `hero-bg.jpg`로 이름 변경
5. 이 폴더에 저장

### 방법 2: 추천 검색어
- Unsplash: "tropical beach", "airplane window", "mountain landscape"
- Pexels: "travel destination", "adventure"
- Pixabay: "holiday vacation"

### 방법 3: 임시 placeholder
현재는 배경 이미지가 없어도 페이지가 작동하지만,
더 나은 시각적 효과를 위해 이미지를 추가하는 것을 권장합니다.

## 최적화 팁
- Next.js Image 컴포넌트가 자동으로 최적화합니다
- WebP 형식으로 저장하면 더 빠른 로딩 가능
- 파일 크기는 500KB 이하 권장
