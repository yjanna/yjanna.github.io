/**
 * 프로젝트 데이터
 * ------------------------------------------------------------------
 * 새 프로젝트를 추가할 때는 이 배열에 항목 하나만 넣으면 됩니다.
 * 카드, 태그 필터, 필터 개수, 통계 숫자가 모두 자동으로 반영됩니다.
 *
 * 이미지: 현재는 기존 저장소의 공개 raw URL을 참조합니다.
 * 로컬 이미지로 바꾸려면 public/images/ 폴더에 파일을 넣고
 * image 값을 '/images/파일명.jpg' 형태로 교체하세요. (README 참고)
 */

export interface Project {
  id: string;
  title: string;
  period: string;
  /** 필터에 쓰이는 태그. 새 태그를 넣으면 필터 버튼이 자동으로 생깁니다. */
  tags: string[];
  /** 외부 링크. 없으면 생략하세요. */
  link?: string;
  /** 썸네일. 없으면 그라데이션 플레이스홀더가 표시됩니다. */
  image?: string;
  imageAlt?: string;
  /** 상세 페이지 목업용 PC/모바일 캡처. 둘 다 있으면 기기 목업으로 표시됩니다. */
  pcImage?: string;
  mobileImage?: string;
  /** 소속 그룹 (예: '메가스터디교육', '프리랜서', '(주)아이디벨') */
  group: string;
  /** 벤토 그리드에 카드로 노출할 대표작. 없으면 아카이브 리스트 행으로 표시됩니다. */
  featured?: boolean;
  /** 묶음 카드의 대표 작업 목록. 모달에 표시됩니다. */
  examples?: string[];
  // ---- 상세 모달용 (TODO: 실제 내용으로 채워주세요) ----
  /** 맡은 역할. 비워두면 모달에 안내 문구가 표시됩니다. */
  role?: string;
  /** 사용 기술. 비워두면 태그가 대신 표시됩니다. */
  stack?: string[];
  /** 기여도/성과. 비워두면 모달에 안내 문구가 표시됩니다. */
  contribution?: string;
}

const IMG = 'https://raw.githubusercontent.com/yjanna/portfolio-2024/main/images';

export const projects: Project[] = [
  // ---------- 메가스터디교육 (2024.03 ~) ----------
  // 월별 작업 기록을 카테고리로 묶은 카드입니다. 대표 작업은 examples에 적습니다.
  {
    id: 'megastudy-promotion',
    title: '프로모션·이벤트 페이지 퍼블리싱',
    period: '2024.03 ~',
    tags: ['PC', 'MOBILE', 'TABLET'],
    image: 'https://img1s.mbest.co.kr/robot/SNS_600x300_251211p.jpg',
    pcImage: 'https://raw.githubusercontent.com/yjanna/yjanna.github.io/main/public/images/promo-pc.jpg',
    mobileImage: 'https://raw.githubusercontent.com/yjanna/yjanna.github.io/main/public/images/promo-mo.jpg',
    imageAlt: '엘리하이 겨울 대모집 프로모션 페이지',
    group: '메가스터디교육',
    role: '유초중사업본부 디자인팀 퍼블리싱파트에서 엘리하이·엠베스트 등 교육 서비스의 프로모션과 이벤트 페이지를 PC·모바일·태블릿 대응으로 제작',
    stack: ['HTML', 'CSS', 'JavaScript', 'ASP'],
    contribution: '시즌별 대규모 프로모션을 반복 제작하며 일정에 맞춘 빠른 오픈과 운영 수정 대응',
    examples: [
      '여름방학·겨울 대모집 프로모션',
      '어린이날·스승의 날 이벤트',
      '백점만점 이벤트, 목달장',
      '장학생 모집·합격실적 홍보페이지',
    ],
  },
  {
    id: 'megastudy-briefing',
    title: '설명회 신청·후기 페이지 제작',
    period: '2024.03 ~',
    tags: ['PC', 'MOBILE'],
    image: 'https://img1s.mbest.co.kr/Robot/sns_240705e_03.png',
    pcImage: 'https://raw.githubusercontent.com/yjanna/yjanna.github.io/main/public/images/briefing-pc.jpg',
    mobileImage: 'https://raw.githubusercontent.com/yjanna/yjanna.github.io/main/public/images/briefing-mo.jpg',
    imageAlt: '엠베스트 온라인 설명회 페이지',
    group: '메가스터디교육',
    role: '엘리하이·엠베스트 온/오프라인 설명회 신청 페이지와 후기 페이지 제작, 당일 시청 페이지 전환과 설문조사 이벤트 추가',
    stack: ['HTML', 'CSS', 'JavaScript', 'ASP'],
    contribution: '설명회 일정에 맞춘 신청 오픈부터 당일 운영, 후기 페이지까지 전 과정 대응',
    examples: [
      '엘리하이 온/오프 동시 설명회 신청 페이지',
      '엠베스트 온라인·오프라인 설명회 신청 페이지',
      '과학고·영재학교 설명회 후기 페이지',
    ],
  },
  {
    id: 'megastudy-lecture-pr',
    title: '강좌 PR 페이지 제작',
    period: '2024.03 ~',
    tags: ['PC', 'MOBILE', 'TABLET'],
    image: 'https://img1s.mbest.co.kr/Robot/600x300_251224L.jpg',
    pcImage: 'https://raw.githubusercontent.com/yjanna/yjanna.github.io/main/public/images/lecture-pc.jpg',
    mobileImage: 'https://raw.githubusercontent.com/yjanna/yjanna.github.io/main/public/images/lecture-mo.jpg',
    imageAlt: '클로즈업 베스트 강좌 PR 페이지',
    group: '메가스터디교육',
    role: '강사별 강좌 소개와 베스트 강좌 PR 페이지를 시리즈 형태로 제작',
    stack: ['HTML', 'CSS', 'JavaScript', 'ASP'],
    contribution: '반복되는 시리즈 페이지를 일정한 품질로 꾸준히 제작',
    examples: [
      '선생님의 강좌가 궁금해요 시리즈',
      '클로즈업 베스트 강좌 PR',
      '신규 강사 입성 프로모션',
    ],
  },
  {
    id: 'megastudy-partnership',
    title: '제휴·B2B 판매 페이지 제작',
    period: '2024.03 ~',
    tags: ['PC', 'MOBILE'],
    image: 'https://img1s.mbest.co.kr/Pub_event/20220517c/top.jpg',
    pcImage: 'https://raw.githubusercontent.com/yjanna/yjanna.github.io/main/public/images/partner-pc.jpg',
    mobileImage: 'https://raw.githubusercontent.com/yjanna/yjanna.github.io/main/public/images/partner-mo.jpg',
    imageAlt: '군인공제회 제휴 판매 페이지',
    group: '메가스터디교육',
    role: '복지몰 입점용 제휴 상품 페이지와 기관 제휴 판매 페이지의 프론트·어드민·외부 디자인 작업',
    stack: ['HTML', 'CSS', 'JavaScript', 'ASP'],
    contribution: '제휴처별 조건이 다른 판매 페이지를 기관별로 맞춤 제작',
    examples: [
      '삼성블루베리·SK앰앤서비스 복지몰 입점 제휴 상품',
      '경찰청·소방공무원·군인공제회 자녀할인 제휴 페이지',
      '호두랩스 제휴 판매 페이지',
    ],
  },
  {
    id: 'megastudy-service',
    title: '서비스 구축·개편',
    period: '2024.03 ~',
    tags: ['PC', 'MOBILE'],
    image: 'https://img1s.mbest.co.kr/Robot/600x300_250711h.jpg',
    pcImage: 'https://raw.githubusercontent.com/yjanna/yjanna.github.io/main/public/images/service-pc.jpg',
    mobileImage: 'https://raw.githubusercontent.com/yjanna/yjanna.github.io/main/public/images/service-mo.jpg',
    imageAlt: '하이엠수학 홈페이지',
    group: '메가스터디교육',
    role: '서비스 홈페이지 구축과 개편, 신규 서비스 화면 개발',
    stack: ['HTML', 'CSS', 'JavaScript', 'ASP'],
    contribution: '홈페이지 구축부터 전체 개편, 신규 서비스 프론트엔드 개발까지 담당',
    examples: [
      '고학년 프라임탭 나의학습방 개편',
      '엠베스트SE 홈페이지 및 영업프로모션 홈페이지',
      '하이엠수학 홈페이지 개발',
      '목달장 전체 프론트·로직·참여 프로세스 및 어드민 개편',
      'AI 자기소개서 평가 프로그램 화면 개발',
      '초등 모바일 사이트 개편',
    ],
  },

  // ---------- 프리랜서 ----------
  {
    id: 'incheon-safety',
    title: '인천광역시 중대재해 예방체계 통합관리시스템',
    period: '2023.11 ~ 2023.12',
    tags: ['반응형', 'PC', 'MOBILE'],
    image: `${IMG}/@img_incheon.jpg`,
    imageAlt: '인천광역시 중대재해 예방체계 통합관리시스템 화면',
    group: '프리랜서',
    // TODO: 역할/기술/기여도를 채워주세요.
  },

  // ---------- (주)아이디벨 ----------
  {
    id: 'okta',
    featured: true,
    title: '세계한인경제인대회 참가 신청 페이지 구축',
    period: '2023.08 ~ 2023.09',
    tags: ['반응형', 'PC', 'MOBILE'],
    image: `${IMG}/@img_okta.jpg`,
    imageAlt: '세계한인경제인대회 참가 신청 페이지 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'inter-m',
    title: 'inter-M 제품·기업·조달청 홈페이지 리뉴얼 및 관리자 페이지 구축',
    period: '2023.05 ~ 2023.08',
    tags: ['적응형', 'PC', 'MOBILE'],
    link: 'https://www.inter-m.com/product/',
    image: `${IMG}/@img_interM.png`,
    imageAlt: 'inter-M 홈페이지 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'sejongpac',
    featured: true,
    title: '세종문화회관 디지털 티켓 UI 화면 구축 및 좌석현황 화면 리뉴얼',
    period: '2023.06',
    tags: ['MOBILE', 'TABLET'],
    link: 'https://www.sejongpac.or.kr/portal/main/contents.do?menuNo=200223',
    image: `${IMG}/@img_sejong.jpg`,
    imageAlt: '세종문화회관 디지털 티켓 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'bondosirak',
    featured: true,
    title: '본도시락 랜딩페이지 구축',
    period: '2023.05',
    tags: ['반응형', 'PC', 'MOBILE', 'GSAP'],
    link: 'https://www.bondosirak-start.co.kr/',
    image: `${IMG}/@img_bonif.jpg`,
    imageAlt: '본도시락 랜딩페이지 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'miut',
    featured: true,
    title: '골프존마켓이웃 WEB & APP 리뉴얼',
    period: '2023.03',
    tags: ['MOBILE', 'WEBAPP', 'VUE'],
    link: 'https://miut.golfzonmarket.com/home',
    image: `${IMG}/@img_miut.jpg`,
    imageAlt: '골프존마켓이웃 앱 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'baristella',
    title: '바리스텔라 홈페이지 구축',
    period: '2023.03',
    tags: ['반응형', 'PC', 'MOBILE'],
    link: 'http://baristella.co.kr/',
    image: `${IMG}/@img_baristella.png`,
    imageAlt: '바리스텔라 홈페이지 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'kepco-5g',
    featured: true,
    title: '한전 5G망 운영관리시스템 구축',
    period: '2022.12 ~ 2023.02',
    tags: ['PC', 'VUE'],
    image: `${IMG}/@img_kepco.png`,
    imageAlt: '한전 5G망 운영관리시스템 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'ggotti',
    title: '꽃그리는아이 홈페이지 구축',
    period: '2022.12',
    tags: ['적응형', 'PC', 'MOBILE', 'GSAP'],
    link: 'http://www.ggotti.co.kr',
    image: `${IMG}/@img_ggotti.png`,
    imageAlt: '꽃그리는아이 홈페이지 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'honda-admin',
    featured: true,
    title: '혼다코리아 온라인 플랫폼 관리자 페이지 구축',
    period: '2022.10 ~ 2023.05',
    tags: ['PC'],
    image: `${IMG}/@img_honda.jpg`,
    imageAlt: '혼다코리아 온라인 플랫폼 관리자 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'goongneung',
    title: '궁능유적본부 전산발권 관리시스템 구축',
    period: '2022.10 ~ 2022.12',
    tags: ['PC', 'VUE'],
    image: `${IMG}/@img_goongneung.jpg`,
    imageAlt: '궁능유적본부 전산발권 관리시스템 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'hansol-admin',
    title: '한솔홈데코 관리자 페이지 구축',
    period: '2022.07 ~ 2022.09',
    tags: ['PC'],
    image: `${IMG}/@img_lasola.jpg`,
    imageAlt: '한솔홈데코 관리자 페이지 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'i-mate',
    featured: true,
    title: '인천테크노파크 제조기술 연계 플랫폼 I-Mate 리뉴얼',
    period: '2022.05 ~ 2022.11',
    tags: ['반응형', 'PC', 'MOBILE', 'VUE'],
    link: 'https://www.imfactory.or.kr/',
    image: `${IMG}/@img_imate.jpg`,
    imageAlt: '인천테크노파크 I-Mate 플랫폼 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'korea-city-pass',
    title: '코리아시티패스 스마트 투어 플랫폼 구축',
    period: '2022.01 ~ 2022.03',
    tags: ['반응형', 'PC', 'MOBILE', 'VUE'],
    image: `${IMG}/@img_kcp.jpg`,
    imageAlt: '코리아시티패스 스마트 투어 플랫폼 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'golping',
    featured: true,
    title: '골핑 WEB & APP 리뉴얼',
    period: '2021.10 ~ 2022.01',
    tags: ['MOBILE', 'WEBAPP', 'VUE'],
    link: 'https://m.golping.golfzon.com/',
    image: `${IMG}/@img_golping.jpg`,
    imageAlt: '골핑 앱 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'toyota-mileage',
    title: 'TOYOTA 앱 마일리지시스템 구축',
    period: '2021.09 ~ 2022.02',
    tags: ['MOBILE', 'WEBAPP'],
    link: 'https://www.toyotakoreaapp.co.kr/main.do',
    image: `${IMG}/@img_toyota.jpg`,
    imageAlt: 'TOYOTA 앱 마일리지 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'nmfk-logistics',
    title: '국립박물관 문화재단 물류정보시스템 구축',
    period: '2021.09 ~ 2021.11',
    tags: ['반응형', 'PC', 'PDA'],
    image: `${IMG}/@img_nmfk.jpg`,
    imageAlt: '국립박물관 문화재단 물류정보시스템 화면',
    group: '(주)아이디벨',
  },
  {
    id: 'itp-platform',
    title: '인천지역 시제품 제작/양산 제조기업 온라인 플랫폼 구축',
    period: '2021.09 ~ 2021.11',
    tags: ['반응형', 'PC', 'MOBILE'],
    image: `${IMG}/@img_itp.jpg`,
    imageAlt: '인천지역 제조기업 온라인 플랫폼 화면',
    group: '(주)아이디벨',
  },
];

/** 필터 버튼에 우선 노출할 태그 순서. 데이터에 새 태그가 생기면 뒤에 자동으로 붙습니다. */
const FILTER_PRIORITY = ['반응형', 'VUE', 'WEBAPP', 'GSAP', '적응형', 'MOBILE', 'PC', 'TABLET', 'PDA'];

export interface TagFilter {
  tag: string;
  count: number;
}

/** 데이터에서 태그와 개수를 자동 생성합니다. */
export function getTagFilters(list: Project[] = projects): TagFilter[] {
  const counts = new Map<string, number>();
  for (const project of list) {
    for (const tag of project.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => {
      const ai = FILTER_PRIORITY.indexOf(a.tag);
      const bi = FILTER_PRIORITY.indexOf(b.tag);
      if (ai !== -1 || bi !== -1) {
        return (ai === -1 ? Number.MAX_SAFE_INTEGER : ai) - (bi === -1 ? Number.MAX_SAFE_INTEGER : bi);
      }
      return b.count - a.count;
    });
}

/** 소속 그룹 목록 (데이터 순서 유지) */
export function getGroups(list: Project[] = projects): string[] {
  return [...new Set(list.map((p) => p.group))];
}
