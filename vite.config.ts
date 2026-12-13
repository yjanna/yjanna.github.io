import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages의 프로젝트 페이지(https://<계정>.github.io/<저장소>/)에 배포할 때는
// base를 '/<저장소이름>/'으로 바꿔주세요. Vercel/Netlify/사용자 페이지에서는 '/' 그대로 둡니다.
export default defineConfig({
  plugins: [react()],
  base: '/',
});
