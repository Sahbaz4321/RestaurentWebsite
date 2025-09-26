import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";
import '../css/About.css';
const About = () => {
  return (
    <section className="about py-5 mt-3 ms-2">
      <div className="container">
        <div className="row align-items-center">
          {/* -------- About Text Column -------- */}
          <div className="col-12 col-md-6 mb-4 mb-md-0 about">
            <h1 className="display-4 fw-light">ABOUT US</h1>
            <p className="fs-5 lead">The only thing we're serious about is food.</p>
            <p className="fs-6 lead">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Provident
              possimus optio adipisci dolores impedit illum iusto perferendis,
              laudantium quod accusamus consequuntur consectetur, tempore nulla
              error iure reiciendis dolorem assumenda. Necessitatibus fugit
              asperiores totam rem esse exercitationem iusto ipsum qui dolore ex,
              accusantium repellat mollitia repellendus.
            </p>
            <Link
              to={"/"}
              className="btn btn-outline-dark mt-3 d-inline-flex align-items-center"
            >
              Explore Menu
              <span className="ms-2 d-flex justify-content-center align-items-center bg-dark text-white rounded-circle p-1">
                <HiOutlineArrowRight />
              </span>
            </Link>
          </div>

          {/* -------- Image Column -------- */}
          <div className="col-12 col-md-6 text-center">
            <img
              src="about.png"
              alt="about"
              className="img-fluid"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
