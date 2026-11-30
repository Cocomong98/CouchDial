# CouchDial 랜딩페이지

React, TypeScript, Tailwind CSS로 만든 정적 사이트입니다. Tailwind는 공통 배치에 사용하고, 기존 반응형 화면과 데모의 프레임별 스타일은 `src/style.css`와 `src/demos.css`에서 관리합니다.

```bash
npm ci
npm run dev
npm run build
```

Vercel에서는 GitHub의 `Cocomong98/CouchDial` 저장소, 프로덕션 브랜치 `main`, 루트 디렉터리 `landing`을 사용합니다. Vite 빌드 출력 경로는 `dist`입니다.

첫 화면 데모를 먼저 불러옵니다. 아래 데모는 화면 가까이에 도달한 뒤 이미지 로딩을 시작하며, 보이는 동안만 재생합니다. 모션 감소 설정에서는 시작과 결과를 보여줍니다.

2026-11-30에 로컬 Chrome의 320×568, 390×844, 844×390, 1440×900 화면에서 가로 넘침, 첫 화면 요청 수, 데모 재생과 일시 정지, 탭 키보드 탐색과 모션 감소를 확인했습니다. 첫 화면의 데모 리소스 요청은 21개에서 7개로 줄었습니다.

데모에는 [Big Buck Bunny](https://peach.blender.org/about/)의 무음 발췌와 캡처가 포함되어 있습니다. © 2008 Blender Foundation · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
