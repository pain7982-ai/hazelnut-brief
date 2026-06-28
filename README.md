# Hazelnut Brief

개인 뉴스 브리핑 아카이브 정적 사이트입니다.

## GitHub에 올리는 법

1. 이 폴더 안의 파일을 전부 업로드합니다. zip 파일 자체가 아니라 압축을 푼 파일들을 올려야 합니다.
2. GitHub 저장소 `Settings` → `Pages`로 갑니다.
3. `Deploy from a branch` → `main` → `/root` → `Save`를 선택합니다.
4. 몇 분 뒤 `https://사용자명.github.io/hazelnut-brief/` 형태의 주소가 생깁니다.

## 파일 구조

- `index.html`: 노트북/데스크톱 풀버전
- `compact.html`: 모바일 집중형 버전
- `style.css`: 디자인
- `app.js`: 검색, 필터, 날짜 접기, 상세 팝업
- `data.js`: 기사 데이터. 매일 업데이트할 때 주로 이 파일만 수정하면 됩니다.
- `CODEX_PROMPT.md`: Codex에게 줄 작업 지시문
- `.nojekyll`: GitHub Pages 안정 배포용

## 기사 이미지 운영

현재 버전은 캡처가 없는 기사도 비어 보이지 않도록 자동 뉴스 프리뷰 카드를 표시합니다.
실제 기사 캡처를 넣고 싶으면 `visual.type`을 `image`로 확장하거나, Codex에게 스크린샷 파일을 `assets/screenshots/`에 넣고 카드에 연결하라고 지시하면 됩니다.
