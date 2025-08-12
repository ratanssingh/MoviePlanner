import React from 'react';

const Tag = ({ label, color }) => {
  const tagStyle = {
    backgroundColor: color,
  };
  return (
    <span className="tag" style={tagStyle}>
      {label}
    </span>
  );
};

export default Tag;