// Node.js 내장 모듈입니다. 백엔드용 패키지를 설치할 필요가 없습니다.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const contentFile = path.join(root, 'shared', 'home.json');

// 파일 확장자에 따라 브라우저가 파일을 올바르게 해석하도록 알려줍니다.
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

// req = 브라우저의 요청(request), res = 서버의 응답(response)
export function makeServer() {
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');

      if (req.method !== 'GET') {
        res.setHeader('Allow', 'GET');
        return sendJson(res, 405, { message: 'GET 요청만 지원합니다.' });
      }

      // 요청 주소가 /api/home이면 JSON 정보를 전송합니다.
      if (url.pathname === '/api/home') {
        const data = JSON.parse(await readFile(contentFile, 'utf8'));
        return sendJson(res, 200, data);
      }

      if (url.pathname.startsWith('/api/')) {
        return sendJson(res, 404, { message: '존재하지 않는 API입니다.' });
      }

      // 배포 모드에서는 npm run build로 생성한 dist 폴더도 제공합니다.
      const relative = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname.slice(1));
      const target = path.resolve(dist, relative);

      // dist 폴더 밖의 파일에는 접근하지 못하도록 합니다.
      const fromDist = path.relative(dist, target);
      if (!fromDist || fromDist.startsWith('..' + path.sep) || fromDist === '..' || path.isAbsolute(fromDist)) {
        return sendJson(res, 403, { message: '접근할 수 없는 파일입니다.' });
      }

      try {
        if (!(await stat(target)).isFile()) throw new Error('파일 없음');
        const file = await readFile(target);
        res.writeHead(200, { 'Content-Type': mime[path.extname(target)] || 'application/octet-stream' });
        return res.end(file);
      } catch {
        return sendJson(res, 404, { message: '파일이 없습니다. 개발 중에는 http://127.0.0.1:5173 을 이용하세요.' });
      }
    } catch (error) {
      console.error(error);
      return sendJson(res, 500, { message: '서버 오류가 발생했습니다.' });
    }
  });
}

// 직접 실행했을 때만 서버를 시작합니다. 테스트에서 import하면 시작하지 않습니다.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 3001);
  makeServer().listen(port, '127.0.0.1', () => {
    console.log('백엔드 실행: http://127.0.0.1:' + port + '/api/home');
  });
}
