import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { makeServer } from '../server/index.mjs';

// API가 JSON을 전달하는지, 잘못된 요청을 거부하는지 확인하는 테스트입니다.
test('홈페이지 API', async () => {
  const server = makeServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port;

  try {
    const response = await fetch(base + '/api/home');
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /application\/json/);
    const data = await response.json();
    assert.equal(typeof data.title, 'string');
    assert.equal(typeof data.description, 'string');

    const missing = await fetch(base + '/api/not-found');
    assert.equal(missing.status, 404);
    const method = await fetch(base + '/api/home', { method: 'POST' });
    assert.equal(method.status, 405);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
