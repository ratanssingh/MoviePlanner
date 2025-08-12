import React from 'react';
import Poster from './Poster';
import Tag from './Tag';

const MovieCard = ({ title, genre, posterUrl, rating }) => {
  return (
    <div className="movie-card">
      <Poster src={posterUrl} alt={`${title} poster`} size="medium" />
      <h2>{title}</h2>
      <div className="movie-card-tags">
        <Tag label={genre} color="#4f46e5" />
        {rating >= 8 && <Tag label="Recommended" color="#16a34a" />}
      </div>
      <p>Rating: {rating}/10</p>
    </div>
  );
};

export default MovieCard;