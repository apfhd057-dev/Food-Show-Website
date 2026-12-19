import React, { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Footer from './components/Footer.jsx';
import { getHome } from './api.js';
import sampleContent from '../shared/home.json';

// App은 화면 전체를 조립하는 가장 상위 컴포넌트입니다.
export default function App() {
  // useState는 화면에서 변경될 수 있는 값을 기억합니다.
  const [content, setContent] = useState(sampleContent);
  const [status, setStatus] = useState('loading');

  // 최초 화면이 나타난 뒤, 백엔드에 데이터를 요청합니다.
  useEffect(() => {
    const controller = new AbortController();

    async function loadHome() {
      try {
        const data = await getHome(controller.signal);
        setContent(data); // 값이 바뀌면 React가 화면을 다시 그립니다.
        setStatus('success');
      } catch (error) {
        // 다른 화면으로 이동해 요청이 취소된 경우에는 오류를 표시하지 않습니다.
        if (error.name !== 'AbortError') setStatus('error');
      }
    }

    loadHome();
    return () => controller.abort();
  }, []);

  // JSX: HTML과 비슷하지만 JavaScript 안에서 화면을 작성하는 문법입니다.
  // { } 안에 변수나 JavaScript 표현식을 넣을 수 있습니다.
  return (
    <div className="site">
      <Header brand={content.brand} />
      <main id="home" className="main">
        {/* props: 부모(App)가 자식(Hero)에게 전달하는 데이터입니다. */}
        <Hero content={content} />
        {/* 정상 작동 시에는 별도 상태 문구를 표시하지 않습니다. */}
        <p className="sr-only" role="status">
          {status === 'loading' ? '홈페이지 정보 불러오는 중' : ''}
        </p>
        {status === 'error' && (
          <p className="notice" role="status">
            서버에 연결하지 못해 기본 내용을 표시합니다.
          </p>
        )}
      </main>
      <Footer brand={content.brand} footer={content.footer} />
    </div>
  );
}
