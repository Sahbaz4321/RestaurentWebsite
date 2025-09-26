import React from "react";
import { data } from "../restApi.json";

const WhoAreWe = () => {
  return (
    <section className="who_are_we py-5" id="who_are_we">
      <div className="container">
        <div className="row align-items-center">
          {/* Left side (first 2 cards) */}
          <div className="col-12 col-md-3 d-flex flex-column justify-content-center">
            {data[0].who_we_are.slice(0, 2).map((element) => (
              <div
                className="card border-0 text-center mb-4"
                key={element.id}
              >
                <h1 className="display-5 fw-light">{element.number}</h1>
                <p className="fs-5 text-muted">{element.title}</p>
              </div>
            ))}
          </div>

          {/* Center Image */}
          <div className="col-12 col-md-6 text-center position-relative mb-4 mb-md-0">
            <img
              src="center.svg"
              alt="gradientBg"
              className="position-absolute top-0 start-50 translate-middle-x"
              style={{ width: "500px", zIndex: "-1" }}
            />
            <img
              src="whoweare.png"
              alt="food"
              className="img-fluid position-relative"
              style={{ maxHeight: "635px" }}
            />
          </div>

          {/* Right side (last 2 cards) */}
          <div className="col-12 col-md-3 d-flex flex-column justify-content-center">
            {data[0].who_we_are.slice(2).map((element) => (
              <div
                className="card border-0 text-center mb-4"
                key={element.id}
              >
                <h1 className="display-5 fw-light">{element.number}</h1>
                <p className="fs-5 text-muted">{element.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoAreWe;
