import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    // 브라우저의 /api 요청을 백엔드(3001번 포트)로 전달합니다.
    proxy: {
      '/api': 'http://127.0.0.1:3001',
    },
  },
});
