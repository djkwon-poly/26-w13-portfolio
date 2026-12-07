// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '권동준',      // 이름 (또는 닉네임)
  intro: '사이버 보안과에서 웹 프로그래밍을 배운 권동준입니다.',     // 한 줄 소개
  github: 'https://github.com/djkwon-poly',    // https://github.com/<내아이디>
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://djkwon-poly.github.io/26-w04-calculator/', code: 'https://github.com/djkwon-poly/26-w04-calculator',
    summary: '키보드와 버튼으로 사칙연산을 수행하고 결과를 확인하는 계산기',
    learned: '입력 상태와 연산 로직을 연결하고, 사용자 조작에 따라 화면을 갱신하는 흐름을 익혔습니다.',
    image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://djkwon-poly.github.io/26-w04-profilecard/', code: 'https://github.com/djkwon-poly/26-w04-profilecard',
    summary: '화면 크기에 맞춰 레이아웃이 달라지는 프로필 카드',
    learned: '유연한 CSS 레이아웃을 사용해 작은 화면에서도 콘텐츠를 읽기 쉽게 배치하는 방법을 익혔습니다.',
    image: 'w04-profilecard.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://djkwon-poly.github.io/26-w05-web-inline/', code: 'https://github.com/djkwon-poly/26-w05-web-inline',
    summary: '보안회사의 서비스와 정보를 소개하는 웹사이트',
    learned: 'HTML 구조와 스타일을 구성하고, 코드 자동 완성 제안을 검토하는 과정을 경험했습니다.',
    image: 'w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://djkwon-poly.github.io/26-w05-web-plan/', code: 'https://github.com/djkwon-poly/26-w05-web-plan',
    summary: '구현 계획을 세운 뒤 화면과 콘텐츠를 구성한 보안회사 웹사이트',
    learned: '작업을 작은 단계로 나누고 구현 전에 계획을 검토하는 방법을 익혔습니다.',
    image: 'w05-web-plan.png',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://djkwon-poly.github.io/26-w06-apple/', code: 'https://github.com/djkwon-poly/26-w06-apple',
    summary: '사과를 조작하며 규칙에 따라 진행하는 웹 게임',
    learned: '요구사항을 정리하고 사용자 입력, 게임 상태, 화면 업데이트를 연결하는 과정을 경험했습니다.',
    image: 'w06-apple.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://djkwon-poly.github.io/26-w06-minesweeper/', code: 'https://github.com/djkwon-poly/26-w06-minesweeper',
    summary: '격자판의 칸을 확인하며 지뢰를 찾는 퍼즐 게임',
    learned: '격자 데이터와 칸의 상태를 관리하고, 조건에 따라 결과를 표시하는 방법을 익혔습니다.',
    image: 'w07-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://djkwon-poly.github.io/26-w08-todo/', code: 'https://github.com/djkwon-poly/26-w08-todo',
    summary: '할 일을 추가하고 진행 상태를 관리하는 목록 도구',
    learned: '사용자 입력으로 목록 데이터를 만들고, 항목의 상태를 화면에 반영하는 흐름을 익혔습니다.',
    image: 'w08-todo.png',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: 'https://djkwon-poly.github.io/26-w09-diary/', code: 'https://github.com/djkwon-poly/26-w09-diary',
    summary: '하루의 감정을 기록하고 다시 살펴보는 일기 서비스',
    learned: 'React 화면과 데이터 저장소를 연결해 기록을 저장하고 불러오는 구조를 경험했습니다.',
    image: 'w09-diary.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://djkwon-poly.github.io/26-w10-weather/', code: 'https://github.com/djkwon-poly/26-w10-weather',
    summary: '날씨와 미세먼지 정보를 한눈에 확인하는 대시보드',
    learned: '외부 API의 데이터를 받아 필요한 정보를 정리해 화면에 표시하는 과정을 익혔습니다.',
    image: 'w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://djkwon-poly.github.io/26-w11-mobile-otp/', code: 'https://github.com/djkwon-poly/26-w11-mobile-otp',
    summary: '일회용 인증 코드의 생성과 확인 흐름을 다루는 도구',
    learned: 'Web Crypto API를 활용한 인증 코드 처리와 시간에 따른 코드 갱신 흐름을 살펴봤습니다.',
    image: 'w11-mobile-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://djkwon-poly.github.io/26-w12-password/', code: 'https://github.com/djkwon-poly/26-w12-password',
    summary: '비밀번호의 안전성을 확인하는 웹 보안 도구',
    learned: '브라우저 암호화 API와 외부 유출 확인 서비스를 활용할 때 보안과 개인정보를 고려하는 방법을 익혔습니다.',
    image: 'w12-password.png',
  },
]
