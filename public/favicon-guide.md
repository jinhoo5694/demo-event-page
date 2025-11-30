# Favicon 및 앱 아이콘 가이드

이 프로젝트에는 다음 아이콘 파일들이 필요합니다:

## 필요한 파일들

### 1. Favicon (app 폴더에 위치)
- `app/favicon.ico` - 기본 favicon (32x32 또는 16x16)
- `app/icon.png` - 범용 아이콘 (512x512 권장)
- `app/apple-icon.png` - Apple 기기용 아이콘 (180x180)

### 2. Open Graph 이미지 (선택사항)
- `app/opengraph-image.jpg` - SNS 공유 시 표시될 이미지 (1200x630)

## 생성 방법

### 온라인 도구 사용
1. [Favicon Generator](https://realfavicongenerator.net/)
2. [Favicon.io](https://favicon.io/)

### 디자인 가이드라인
- **주요 색상**: 청록색 (#009e9e) 또는 오렌지 (#ff9800)
- **컨셉**: 여행, 비행기, 지구본, 또는 간단한 로고
- **스타일**: 미니멀하고 깔끔한 디자인

### 빠른 생성 (텍스트 기반)
Favicon.io에서 다음 설정으로 생성:
- Text: 여행 또는 T (Travel의 첫 글자)
- Background: #009e9e (Primary color)
- Font: Pretendard 또는 Sans-serif
- Font Size: 적절히 조정

## 파일 배치

생성된 파일들을 다음과 같이 배치:

```
app/
├── favicon.ico          # 32x32 또는 16x16
├── icon.png            # 512x512
├── apple-icon.png      # 180x180
└── opengraph-image.jpg # 1200x630 (선택사항)
```

## 자동 인식

Next.js 15는 app 폴더의 이러한 파일들을 자동으로 인식하고 적절한 메타데이터를 생성합니다.
별도의 설정이 필요 없습니다.

## 확인 방법

1. 개발 서버 실행: `npm run dev`
2. 브라우저 탭에서 favicon 확인
3. 개발자 도구 > Elements > `<head>` 섹션에서 링크 태그 확인
