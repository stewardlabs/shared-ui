# shared-ui

Steward Labs · 디자인 토큰 + Tailwind preset 공유 패키지.

stewardlabs.io, aethor.io 등 브랜드 웹사이트가 공유하는 색상·타이포그래피
토큰과 Tailwind preset을 모은 단일 소스. 각 웹 레포에서 git submodule로
참조한다.

## 구성

- `tokens/stewardlabs-web.css` — stewardlabs.io 시각 토큰 전부(`--sl-*` — 색·서체·크기·간격·길이·모션).
  정본은 STEWARD-DOCS `stewardlabs-web-brief.md` '웹 시각 사양'이고 이 파일은 그 파생물이다. 값을 바꿀 때 머지는
  여기가 먼저다 — 이 파일(필요하면 아래 증명의 면제도)을 `main`에 머지하고, 같은 작업에서 브리프 PR이 그 커밋을
  핀으로 가리켜 대조를 통과한 뒤, 아래 증명을 다시 찍어야 사이트가 받는다. 증명을 찍기 전의 `main`은 사이트가 받을
  수 없는 중간 상태이므로 그 작업에서 끝까지 닫는다
- `tokens/stewardlabs-web.brief-stamp.json` — 위 토큰과 브리프의 양방향 대조 증명(브리프 커밋·값 지문·토큰
  파일 sha256·면제와 사유). config `finalize-frontend-brief/scripts/check_web_tokens.py --write`로만 갱신하고,
  면제만 손으로 쓴다. 사이트 CI는 토큰 sha256이 이 증명과 같은지 본다 — 토큰 파일은 주석만 바꿔도 다시 찍는다
- `tailwind/stewardlabs-web.css` — stewardlabs.io용 Tailwind v4 테마. 기본 네임스페이스를 비우고 위 변수만
  가리킨다
- `assets/stewardlabs/` — stewardlabs.io가 쓰는 CI 로고(가로 락업 v3, 워드마크 단독, 심볼, 파비콘 컷). 정본
  STEWARD-DOCS `brand/design-system-kit/assets/`와 바이트가 같은 사본이다 — 고칠 때는 정본을 먼저 고치고 다시
  복사한다
- `tokens/colors.css`·`tokens/typography.css` — Aethor 색상 팔레트(`--ae-*`)와 공유 서체 토큰
- `tailwind-preset-aethor.js` — aethor.io용 Tailwind preset
- `assets/aethor-*.svg` — Aethor 워드마크

## 공개 레포 — 넣을 수 있는 것

이 레포는 public이다. **push가 곧 공개다** — main 머지가 아니라 브랜치 push 시점에 누구나
볼 수 있다. 그래서 여기에는 공개해도 되는 것만 둔다.

- 사이트가 배포로 공개하는 값·자산, 또는 공개를 수용한 브랜드 자산(사이트 출시 전 재파생 포함)만
  둔다. 비밀값·내부 문서·미공개 제품 정보는 두지 않는다.
- 서체 파일을 넣으면 그 라이선스 파일(SIL OFL 등)을 함께 둔다 — 재배포 조건이다. 재배포가
  허용되지 않는 서체·이미지는 넣지 않는다.
- 기계 게이트는 secret scanning·push protection(비밀값 패턴)뿐이고, 내용 판단은 PR 승인이 한다.
  브랜치 push는 승인 전이므로 push 전에 위 조건을 스스로 확인한다.

공개 전환의 근거는 `stewardlabs-git-cicd-strategy.md` 'CI/CD 파이프라인 > GitHub Actions 설정'의
`shared-ui` 서브모듈 문단이다.

## 사용 (submodule)

소비 레포에서 https URL로 참조한다 — Cloudflare Workers Builds가 https clone만 한다.

```bash
git submodule add https://github.com/stewardlabs/shared-ui.git shared-ui
```

소비 레포 CI는 자격 증명 없이 서브모듈을 받고, 기록된 커밋이 이 레포 `main`에 있는지 확인한다.

CSS에서:

```css
@import "../../shared-ui/tokens/colors.css";
```

## License

© 2026 Steward Labs. All rights reserved.
See [LICENSE](LICENSE) for details.
