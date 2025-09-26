import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

const NotFound = () => {
  return (
    <section
      className="notFound d-flex align-items-center"
      style={{
        minHeight: "100vh",
        background: "url(/background.svg) no-repeat right/cover",
      }}
    >
      <div className="container text-center py-5">
        <img
          src="/notFound.svg"
          alt="notFound"
          className="img-fluid mb-4"
          style={{ maxWidth: 520 }}
        />

        <h1 className="display-5 fw-light mb-2">LOOKS LIKE YOU'RE LOST</h1>
        <p className="text-muted mb-4">
          We can't seem to find the page you're looking for
        </p>

        <Link
          to="/"
          className="btn btn-outline-dark rounded-pill d-inline-flex align-items-center"
        >
          Back to Home
          <span
            className="ms-2 d-inline-flex align-items-center justify-content-center bg-dark text-white rounded-circle"
            style={{ width: 36, height: 36 }}
          >
            <HiOutlineArrowNarrowRight />
          </span>
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
