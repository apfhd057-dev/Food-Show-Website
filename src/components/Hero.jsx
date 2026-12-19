import React, { useState } from 'react';

// Hero는 참고 이미지의 좌측 이미지 영역과 우측 본문 영역입니다.
export default function Hero({ content }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="container hero" aria-labelledby="hero-title">
      <div className="hero-image">
        {/* 이미지 경로가 없거나 로딩에 실패하면 안내 문구를 표시합니다. */}
        {content.image && !imageFailed ? (
          <img
            src={content.image}
            alt={content.imageAlt}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="image-placeholder" role="img" aria-label="본문 이미지 자리">
            본문 이미지
          </div>
        )}
      </div>
      <div className="hero-copy" id="about">
        {/* h1은 페이지의 가장 중요한 제목, p는 본문입니다. */}
        <h1 id="hero-title">{content.title}</h1>
        <p>{content.description}</p>
      </div>
    </section>
  );
}
