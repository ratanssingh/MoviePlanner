import React from 'react';
import Section from './Section';

const PlanForm = ({ plan, onPlanChange }) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onPlanChange({ ...plan, [name]: value });
  };

  const movieTitleCharCount = plan.movieTitle.length;

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <Section title="Plan Your Movie Night">
        <div className="form-field">
          <label htmlFor="movieTitle">Movie Title</label>
          <input
            type="text"
            id="movieTitle"
            name="movieTitle"
            value={plan.movieTitle}
            onChange={handleInputChange}
            maxLength="30"
          />
          <span className="char-count">{movieTitleCharCount}/30</span>
        </div>
        <div className="form-field">
          <label htmlFor="date">Date</label>
          <input type="date" id="date" name="date" value={plan.date} onChange={handleInputChange} />
        </div>
        <div className="form-field">
          <label htmlFor="location">Location</label>
          <input type="text" id="location" name="location" value={plan.location} onChange={handleInputChange} />
        </div>
      </Section>
    </form>
  );
};

export default PlanForm;