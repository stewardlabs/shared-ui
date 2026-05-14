# shared-ui

Steward Labs · 디자인 토큰 + Tailwind preset 공유 패키지.

stewardlabs.io, aethor.io 등 브랜드 웹사이트가 공유하는 색상·타이포그래피
토큰과 Tailwind preset을 모은 단일 소스. 각 웹 레포에서 git submodule로
참조한다.

## 구성

- `tokens/colors.css` — Steward Labs / Aethor 색상 팔레트 (CSS custom properties)
- `tokens/typography.css` — 폰트 패밀리 토큰
- `tailwind-preset-stewardlabs.js` — stewardlabs.io용 Tailwind preset
- `tailwind-preset-aethor.js` — aethor.io용 Tailwind preset
- `assets/` — 브랜드 워드마크 SVG

## 사용 (submodule)

소비 레포에서:

```bash
git submodule add git@github.com:stewardlabs/shared-ui.git shared-ui
```

CSS에서:

```css
@import "../../shared-ui/tokens/colors.css";
```

## License

© 2026 Steward Labs. All rights reserved.
See [LICENSE](LICENSE) for details.
