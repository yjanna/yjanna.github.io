import { useCallback, useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'anna-portfolio-theme';

function getInitialTheme(): Theme {
  // index.html의 인라인 스크립트가 첫 페인트 전에 data-theme을 정해둡니다.
  if (typeof document !== 'undefined') {
    const current = document.documentElement.dataset.theme;
    if (current === 'light' || current === 'dark') return current;
  }
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark';
}

/**
 * 테마 상태 관리
 * - 초기값: localStorage 저장값 → 없으면 prefers-color-scheme (index.html에서 처리)
 * - 토글하면 <html data-theme>를 바꾸고 localStorage에 저장합니다.
 * - 실제 색상은 styles/global.css의 CSS 변수가 담당합니다.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#f7f7f5');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // 저장 실패(프라이빗 모드 등) 시에도 토글 자체는 동작합니다.
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
