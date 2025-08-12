import React, { useState } from 'react';

const predefinedGuests = ["Alice", "Bob", "Charlie", "Dana", "Eve"];

const GuestList = () => {
  const [guests, setGuests] = useState([]);

  const addRandomGuest = () => {
    const randomGuest = predefinedGuests[Math.floor(Math.random() * predefinedGuests.length)];
    if (!guests.includes(randomGuest)) {
      setGuests([...guests, randomGuest]);
    }
  };

  const clearGuests = () => {
    setGuests([]);
  };

  return (
    <div className="guest-list-container">
      <h4>Guest List</h4>
      <div className="guest-actions">
        <button onClick={addRandomGuest}>Add Random Guest</button>
        <button onClick={clearGuests}>Clear List</button>
      </div>
      <ul className="guest-list">
        {guests.map((guest, index) => (
          <li key={index}>{guest}</li>
        ))}
      </ul>
    </div>
  );
};

export default GuestList;