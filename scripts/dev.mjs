// npm run dev 한 번으로 백엔드와 프론트엔드를 동시에 실행합니다.
// child_process도 Node.js의 기본 모듈입니다.
import { spawn } from 'node:child_process';

const commands = [
  ['--watch', 'server/index.mjs'],
  ['node_modules/vite/bin/vite.js'],
];

const children = commands.map((args) =>
  spawn(process.execPath, args, { stdio: 'inherit' })
);

let stopping = false;
function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) child.kill();
  process.exitCode = code;
}

// Ctrl+C를 누르거나 서버 실행에 문제가 생기면 함께 종료합니다.
process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));
for (const child of children) {
  child.on('error', (err) => {
    console.error(err);
    stop(1);
  });
  child.on('exit', (code) => stop(code ?? 0));
}
