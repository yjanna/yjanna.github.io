/**
 * 프로필 / 경력 / 학력 데이터
 * TODO: 현재 경력 기준으로 기간과 내용을 업데이트해주세요.
 */

export const profile = {
  nameKo: '안연주',
  nameEn: 'Yeonju An',
  nickname: 'Anna',
  role: '웹 퍼블리셔',
  roleEn: 'Web Publisher',
  email: 'yjandev@gmail.com',
  intro:
    '웹표준과 웹접근성을 준수하고, 반응형과 인터랙션을 구현할 수 있습니다. ' +
    '웹 에이전시에서 프론트엔드 및 백엔드 개발자, 기획자와 함께 다양한 프로젝트를 진행했습니다. ' +
    '새로운 기술을 배우는 것에 두려움이 없습니다. 그 자리에 멈춰있지 않고 앞으로 계속 나아가고자 합니다.',
  about: [
    '안녕하세요, 웹 퍼블리셔 안연주입니다. 웹 에이전시에서 기획자, 디자이너, 개발자와 함께 다양한 프로젝트를 진행하며 협업 경험을 쌓았습니다.',
    '사용자 경험(UX, User Experience)을 우선적으로 고려하여 화면을 그립니다. 창의적이고 발전가능성 있는 프로젝트를 경험하고 싶습니다. 새로운 기술과 방식에 거부감이 없고 지속적으로 발전하기 위해 노력합니다.',
  ],
  // TODO: 로컬 이미지로 교체하려면 public/images/에 넣고 '/images/@img_about.jpg'로 바꾸세요.
  aboutImage:
    'https://raw.githubusercontent.com/yjanna/portfolio-2024/main/images/@img_about.jpg',
  aboutImageAlt: '노을이 지는 바다',
};

export interface HistoryItem {
  title: string;
  description: string;
  period: string;
}

export const experience: HistoryItem[] = [
  // TODO: 현재 소속/기간으로 업데이트해주세요.
  {
    title: '프리랜서',
    description: '반응형 및 적응형 웹, 앱 UI 개발',
    period: '2023.12 ~',
  },
  {
    title: '(주)아이디벨',
    description: 'FE개발팀 웹 퍼블리셔',
    period: '2021.09 ~ 2023.11',
  },
];

export const education: HistoryItem[] = [
  {
    title: '웹디자인기능사',
    description: '한국산업인력공단',
    period: '2021.04',
  },
  {
    title: 'SBS아카데미 컴퓨터아트학원',
    description: '웹퍼블리셔 교육과정',
    period: '2020.10 ~ 2021.03',
  },
  {
    title: '명지대학교 국어국문학과 졸업',
    description: '인문ICT콘텐츠 연계전공',
    period: '2016.03 ~ 2021.02',
  },
];
