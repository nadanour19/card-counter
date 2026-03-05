import React, { useState } from "react";
import Counter from "./counter";

function StudentCard({ name, major }) {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div className="card text-center p-4" style={{ width: "18rem", margin: "auto" }}>
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">{major}</p>
        <h6>Count: {count}</h6>

        <Counter onIncrement={handleIncrement} />
      </div>
    </div>
  );
}

export default StudentCard;