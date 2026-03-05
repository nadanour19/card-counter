import React from "react";

function Counter({ onIncrement }) {
  return (
    <button className="btn btn-primary" onClick={onIncrement}>
      Increase Count
    </button>
  );
}

export default Counter;