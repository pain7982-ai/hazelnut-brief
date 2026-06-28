# Codex 작업 지시문

이 저장소는 `Hazelnut Brief` 개인 뉴스 브리핑 사이트다.

## 기본 원칙

- `index.html`, `compact.html`, `style.css`, `app.js`는 되도록 건드리지 말고, 기사 추가는 `data.js`에만 반영한다.
- 기사 원문 확인이 가능한 경우 `status: 'confirmed'`로 둔다.
- 네이버 뉴스 등 본문 접근이 불안정하거나 사용자가 캡처/본문을 주지 않은 경우 `status: 'needs-check'`로 둔다.
- 원문 전체 복붙은 하지 말고 직접 쓴 요약과 해설 중심으로 작성한다.
- 카테고리는 반드시 다음 4개 중 하나를 사용한다: `정치·법`, `경제·산업`, `국제`, `사회·문화`.
- 중요도는 1~3 정수로 표시한다.
- 캡처가 없으면 `visual.type: 'generated'` 프리뷰 카드로 둔다.

## 새 기사 추가 방식

`data.js`의 `HAZELNUT_NEWS` 배열 맨 위에 아래 형식의 객체를 추가한다.

```js
{
  id: 'YYYY-MM-DD-short-slug',
  date: 'YYYY-MM-DD',
  title: '기사 제목',
  source: '언론사',
  url: '원문 링크',
  category: '국제',
  importance: 3,
  status: 'confirmed',
  visual: { type: 'generated', label: 'Preview Label', kicker: '짧은 프리뷰 문구', emoji: '📰' },
  tags: ['태그1', '태그2'],
  oneLine: '한 줄 요약',
  summary: ['3줄 요약 1', '3줄 요약 2', '3줄 요약 3'],
  background: '배경지식 문단',
  issues: ['쟁점 1', '쟁점 2', '쟁점 3'],
  positions: {
    'A측': '입장 설명',
    'B측': '입장 설명',
    '시장/전문가': '입장 설명',
    '토론 관점': '입장 설명'
  },
  debate: '토론 포인트 문단',
  memo: '운영자 메모'
}
```

## 검증 체크리스트

- 로컬에서 `index.html`을 열었을 때 기사 카드가 보이는가?
- 검색어 입력 시 카드가 필터링되는가?
- 4분류 버튼이 작동하는가?
- 날짜별 브리핑이 접기/펼치기 되는가?
- 카드의 `자세히` 버튼을 누르면 상세 팝업이 뜨는가?
