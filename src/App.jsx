import React, { useState } from 'react';
import './App.css';
import MovieCard from './Components/MovieCard';
import GuestList from './Components/GuestList';
import Counter from './Components/Counter';
import PlanForm from './Components/PlanForm';
import Section from './Components/Section';

function App() {
  const [plan, setPlan] = useState({
    movieTitle: 'Inception',
    date: '2025-10-26',
    location: 'My Living Room',
  });

  const handlePlanChange = (newPlan) => {
    setPlan(newPlan);
  };

  const movieData = {
    title: 'Inception',
    genre: 'Sci-Fi',
    posterUrl: 'https://m.media-amazon.com/images/I/912AErFSBHL._AC_SL1500_.jpg',
    rating: 8.8,
  };

  return (
    <>
      <h1>Movie Night Planner</h1>
      <div className="app-container">
        <div>
          <Section title="Movie Details">
            <MovieCard {...movieData} />
          </Section>
          <PlanForm plan={plan} onPlanChange={handlePlanChange} />
        </div>
        <div>
          <Section title="Guests & Snacks">
            <GuestList />
            <hr />
            <Counter />
          </Section>
        </div>
        <div>
          <Section title="Live Plan Preview">
            <p><strong>Movie:</strong> {plan.movieTitle}</p>
            <p><strong>Date:</strong> {plan.date}</p>
            <p><strong>Location:</strong> {plan.location}</p>
          </Section>
        </div>
      </div>
    </>
  );
}

export default App;