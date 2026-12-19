import React from 'react';

// Footer는 페이지 맨 아래의 정보를 담당합니다.
export default function Footer({ brand, footer }) {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-inner">
        <strong>{brand}</strong>
        <p>{footer}</p>
        <small>© {new Date().getFullYear()} {brand}</small>
      </div>
    </footer>
  );
}
