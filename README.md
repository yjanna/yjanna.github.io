# Anna's Portfolio (React)

웹 퍼블리셔 안연주의 포트폴리오를 Vite + React + TypeScript로 다시 만든 프로젝트입니다.
기존 다크 테마 디자인을 유지하면서 다크/밝은 모드 전환과 동적 인터랙션을 추가했습니다.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 터미널에 표시되는 주소(기본 http://localhost:5173)로 접속하세요.

## 빌드와 배포

```bash
npm run build    # dist/ 폴더에 정적 파일 생성
npm run preview  # 빌드 결과 미리보기
```

### Vercel / Netlify

저장소를 연결하면 자동으로 인식합니다. 빌드 명령은 `npm run build`, 출력 폴더는 `dist`입니다.

### GitHub Pages

- 사용자 페이지(`<계정>.github.io`) 저장소라면 그대로 배포하면 됩니다.
- 프로젝트 페이지(`<계정>.github.io/<저장소>/`)라면 `vite.config.ts`의 `base`를
  `'/'`에서 `'/<저장소이름>/'`으로 바꿔주세요.
- `dist` 폴더를 배포하는 GitHub Actions 워크플로(예: `actions/deploy-pages`)를 쓰거나,
  `gh-pages` 패키지로 `dist`를 푸시하는 방법이 있습니다.

## 폴더 구조

```
src/
  components/   Header, Hero, Skills, Projects, ProjectModal, About, Contact, Footer, Reveal
  data/         projects.ts, skills.ts, profile.ts  ← 콘텐츠는 여기서 수정
  hooks/        useTheme.ts(테마), useScrollSpy.ts(메뉴 현재 위치)
  styles/       global.css (테마 변수 + 전체 스타일)
  App.tsx       섹션 조립
index.html      메타/OG, 폰트, 테마 초기화 스크립트
```

## 콘텐츠 수정 방법

### 프로젝트 추가/수정

`src/data/projects.ts`의 `projects` 배열에 항목을 추가하면
카드, 태그 필터 버튼, 필터 개수, 히어로 통계 숫자가 자동으로 반영됩니다.

```ts
{
  id: 'my-project',               // 고유 id
  title: '프로젝트 제목',
  period: '2026.01 ~ 2026.03',
  tags: ['반응형', 'PC', 'MOBILE'], // 새 태그를 넣으면 필터 버튼이 자동 생성됨
  link: 'https://example.com',     // 없으면 생략
  image: '/images/my-project.jpg',
  imageAlt: '프로젝트 화면 설명',
  group: '프리랜서',                // 소속 그룹. 새 그룹명도 자동 반영됨
  role: '퍼블리싱 100%',           // 상세 모달에 표시
  stack: ['HTML', 'CSS', 'JavaScript'],
  contribution: '기여도와 성과',
}
```

### 스킬 / 경력 / 학력

- 스킬: `src/data/skills.ts`
- 소개, 경력, 학력, 이메일: `src/data/profile.ts`

### 이미지 교체

현재 프로젝트 썸네일과 About 이미지는 기존 저장소
(`https://github.com/yjanna/portfolio-2024`)의 공개 raw URL을 참조하고 있습니다.
로컬 이미지로 바꾸려면:

1. 프로젝트 루트에 `public/images/` 폴더를 만들고 이미지 파일을 넣습니다.
2. `src/data/projects.ts`의 `image` 값을 `'/images/파일명.jpg'`로 바꿉니다.
   (파일 상단의 `IMG` 상수를 `'/images'`로 바꾸면 한 번에 교체됩니다.)
3. About 이미지는 `src/data/profile.ts`의 `aboutImage`를 같은 방식으로 바꿉니다.

## 테마(다크/밝은 모드) 구조

- 색상은 전부 `src/styles/global.css` 상단의 CSS 변수로 정의되어 있습니다.
  `:root[data-theme='dark']`와 `:root[data-theme='light']` 두 벌이 있고,
  밝은 모드는 배경뿐 아니라 카드·배지·포인트 컬러 명도까지 조정해 대비를 확보했습니다.
- 초기 테마는 `index.html`의 인라인 스크립트가 첫 페인트 전에 결정합니다.
  저장된 선택(localStorage)이 있으면 그 값을, 없으면 기기의
  `prefers-color-scheme` 설정을 따릅니다. 그래서 새로고침해도 깜빡이지 않습니다.
- 헤더의 토글 버튼을 누르면 `src/hooks/useTheme.ts`가 `<html data-theme>`를 바꾸고
  선택을 localStorage(`anna-portfolio-theme`)에 저장합니다.
- 포인트 컬러를 바꾸고 싶으면 두 테마의 `--accent`, `--accent-strong`만 수정하세요.

## 구현된 동적 요소

- 태그 필터 (데이터에서 자동 생성, 개수 표시, 카드 등장 애니메이션)
- 프로젝트 카드 클릭 시 상세 모달 (역할/기술/기여도, Esc·배경 클릭 닫기, 포커스 관리)
- 스크롤 리빌 (IntersectionObserver), 스크롤 스파이 (현재 섹션 메뉴 표시)
- 히어로 숫자 통계 카운트업 (프로젝트 수, 반응형, Vue — 데이터에서 자동 계산)
- 이메일 복사 버튼 + 토스트 알림
- 반응형 브레이크포인트, 키보드 포커스 스타일, `prefers-reduced-motion` 대응

## TODO

- [ ] 경력 업데이트: `src/data/profile.ts`의 `experience` 기간/내용을 현재 기준으로 수정
- [ ] 프로젝트 상세 채우기: `src/data/projects.ts` 각 항목의 `role`, `stack`, `contribution`
      (비워두면 모달에 안내 문구가 표시됩니다)
- [ ] 이미지를 `public/images/` 로컬 파일로 교체 (선택)
- [ ] 배포 도메인이 정해지면 `index.html`에 `og:url`, `og:image` 추가
- [ ] 파비콘 추가 (`public/favicon.svg` 등) 후 `index.html`에 링크
