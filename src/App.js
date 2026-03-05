import React from "react";
import StudentCard from "./studentcard";

function App() {
  return (
    <div className="container mt-5">

      <div id="studentCarousel" className="carousel slide" data-bs-ride="carousel">

        <div className="carousel-inner">

          <div className="carousel-item active text-center">
            <StudentCard name="Nada" major="Computer Engineering" />
          </div>

          <div className="carousel-item text-center">
            <StudentCard name="Layan" major="Software Engineering" />
          </div>

          <div className="carousel-item text-center">
            <StudentCard name="Sara" major="Artificial Intelligence" />
          </div>

        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#studentCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#studentCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>

    </div>
  );
}

export default App;