import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

const Success = () => {
  const [countdown, setCountdown] = useState(10);
  const navigate = useNavigate();

  useEffect(() => {
    const timeoutId = setInterval(() => {
      setCountdown((preCount) => {
        if (preCount === 1) {
          clearInterval(timeoutId);
          navigate("/");
        }
        return preCount - 1;
      });
    }, 1000);
    return () => clearInterval(timeoutId);
  }, [navigate]);

  return (
    <section
      className="d-flex align-items-center"
      style={{ minHeight: "100vh", background: "#f8f9fa" }}
    >
      <div className="container text-center py-5">
        <img
          src="/sandwich.png"
          alt="success"
          className="img-fluid mb-4"
          style={{ maxWidth: 300 }}
        />
        <h1 className="display-6 fw-light mb-3">
          Redirecting to Home in {countdown} seconds...
        </h1>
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

export default Success;
