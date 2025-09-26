import React from "react";
import { data } from "../restApi.json";

const Team = () => {
  return (
    <section className="team py-5" id="team">
      <div className="container">
        {/* Heading Section */}
        <div className="text-center mb-4">
          <h1 className="display-5 fw-semibold">OUR TEAM</h1>
          <p className="text-muted fs-5">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae
            fugit dicta, ipsum impedit quam laboriosam quas doloremque quia
            perferendis laborum.
          </p>
        </div>

        {/* Team Members */}
        <div className="row justify-content-center">
          {data[0].team.map((element) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3 text-center mb-4"
              key={element.id}
            >
              <div className="card border-0 h-100">
                <img
                  src={element.image}
                  alt={element.name}
                  className="img-fluid rounded-circle mx-auto mb-3"
                  style={{ width: "175px", height: "175px", objectFit: "cover" }}
                />
                <h3 className="h5 fw-bold">{element.name}</h3>
                <p className="text-muted mb-0">{element.designation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
