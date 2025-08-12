import React from 'react';

const Poster = ({ src, alt, size }) => {
  const sizeClass = `poster-${size}`;
  return <img src={src} alt={alt} className={`poster ${sizeClass}`} />;
};

export default Poster;