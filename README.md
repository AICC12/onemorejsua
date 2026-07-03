# 오늘의 메뉴는? 🎉

뭘 먹을지 고민될 때 룰렛을 돌려 메뉴를 추천받는 웹앱.
**순수 HTML/CSS/JS, 의존성 없음.** (웹폰트만 CDN으로 불러옵니다.)

## 미리 보기
- `index.html` 을 브라우저에서 바로 열면 됩니다.

## 메뉴 수정
`script.js` 상단의 `MENUS` 배열만 고치면 룰렛이 자동으로 다시 그려집니다.

```js
const MENUS = ["김치찌개", "돈가스", "초밥", /* ... */];
```

## GitHub Pages 배포
1. 이 폴더를 GitHub 저장소로 푸시합니다.
2. 저장소 **Settings → Pages → Build and deployment**
   - Source: `Deploy from a branch`
   - Branch: `main` / `/ (root)`
3. 몇 분 뒤 `https://<사용자명>.github.io/<저장소명>/` 에서 확인.

> `.nojekyll` 파일이 포함되어 있어 Jekyll 처리 없이 정적 파일이 그대로 서빙됩니다.

## 구성
| 파일 | 역할 |
|------|------|
| `index.html` | 마크업 |
| `style.css` | 파티풍 그라데이션 배경 · 룰렛 · 결과 스타일 |
| `script.js` | 룰렛 그리기(Canvas) · 회전 · 콘페티 |
