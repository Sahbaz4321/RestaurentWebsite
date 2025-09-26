import React from "react";
import { data } from "../restApi.json";

const Qualities = () => {
  return (
    <section className="qualities py-5" id="qualities">
      <div className="container">
        <div className="row justify-content-center">
          {data[0].ourQualities.map((element) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex flex-column align-items-center text-center"
              key={element.id}
            >
              <img
                src={element.image}
                alt={element.title}
                className="img-fluid mb-3"
              />
              <p className="h5 fw-bold mb-2">{element.title}</p>
              <p className="text-muted">{element.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Qualities;
