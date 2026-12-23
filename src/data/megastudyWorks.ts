/**
 * 메가스터디교육 카테고리별 대표 작업 (임시 더미 데이터)
 *
 * 실제 작업 목록 전체(163건)는 megastudyWorks.full.ts에 보존돼 있습니다.
 * 나중에 직접 편집해 넣을 때 그 파일에서 골라 이 파일로 옮기면 됩니다.
 * link가 없는 항목은 제목만 표시됩니다.
 */

export interface WorkItem {
  year: number;
  month: number;
  title: string;
  link?: string;
}

export const megastudyWorks: Record<string, WorkItem[]> = {
  'megastudy-promotion': [
    {
      year: 2025,
      month: 12,
      title: '엘리하이 겨울 대모집 — 2026 윈터 UP 클래스',
      link: 'https://junior.mbest.co.kr/pub_event/event/00000807/',
    },
    { year: 2025, month: 7, title: '여름방학 대모집 프로모션' },
    { year: 2025, month: 5, title: '어린이날·스승의 날 이벤트 페이지' },
    { year: 2025, month: 3, title: '백점만점 이벤트 · 목달장 장학생 모집' },
    { year: 2024, month: 11, title: '합격실적 홍보페이지' },
  ],
  'megastudy-briefing': [
    {
      year: 2024,
      month: 7,
      title: '엠베스트 온라인 설명회 신청 페이지',
      link: 'https://www.mbest.co.kr/pub_event/event/00000676/',
    },
    { year: 2025, month: 6, title: '엘리하이 온/오프 동시 설명회 신청 페이지' },
    { year: 2025, month: 2, title: '과학고·영재학교 설명회 후기 페이지' },
    { year: 2024, month: 11, title: '오프라인 설명회 신청·당일 시청 페이지' },
  ],
  'megastudy-lecture-pr': [
    {
      year: 2025,
      month: 12,
      title: '클로즈업 베스트 강좌 PR 페이지',
      link: 'https://www.mbest.co.kr/pub_event/event/00000815/',
    },
    { year: 2025, month: 9, title: '선생님의 강좌가 궁금해요 시리즈' },
    { year: 2025, month: 4, title: '신규 강사 입성 프로모션 페이지' },
    { year: 2024, month: 10, title: '과목별 베스트 강좌 소개 페이지' },
  ],
  'megastudy-partnership': [
    {
      year: 2025,
      month: 5,
      title: '러닝메이트플러스 제휴 수강권 등록 페이지',
      link: 'https://www.mbest.co.kr/cooperation/learningmate/',
    },
    { year: 2025, month: 3, title: '군인공제회 자녀할인 제휴 판매 페이지' },
    { year: 2024, month: 12, title: '경찰청·소방공무원 제휴 페이지' },
    { year: 2024, month: 8, title: '복지몰 입점 제휴 상품 페이지' },
  ],
  'megastudy-service': [
    {
      year: 2025,
      month: 7,
      title: '하이엠수학 홈페이지 개발',
      link: 'https://highmmath.mbest.co.kr/',
    },
    { year: 2026, month: 2, title: '고학년 프라임탭 나의학습방 개편' },
    { year: 2025, month: 10, title: '목달장 프론트·참여 프로세스 개편' },
    { year: 2025, month: 1, title: 'AI 자기소개서 평가 프로그램 화면 개발' },
    { year: 2024, month: 9, title: '초등 모바일 사이트 개편' },
  ],
};
