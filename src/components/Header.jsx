import React from 'react';

// Header는 상단 메뉴를 담당합니다. { brand }는 전달받은 props입니다.
export default function Header({ brand }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label="홈으로 이동">
          {brand}
        </a>
        <nav aria-label="주 메뉴">
          <ul className="nav-list">
            <li><a href="#home">홈</a></li>
            <li><a href="#about">소개</a></li>
            <li><a href="#contact">하단 정보</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
