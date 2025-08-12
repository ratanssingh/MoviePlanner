import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    if (count < 20) {
      setCount(count + 1);
    }
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div className="counter-container">
      <h4>Snack Counter</h4>
      <div className="counter">
        <button onClick={decrement} disabled={count === 0} className="counter-btn">-</button>
        <span className="counter-value">{count}</span>
        <button onClick={increment} disabled={count === 20} className="counter-btn">+</button>
      </div>
      {count > 15 && <p className="snack-overload">Snack Overload!</p>}
    </div>
  );
};

export default Counter;