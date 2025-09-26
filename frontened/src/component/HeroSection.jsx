import React from 'react';
import '../css/HeroSection.css';
import Navbar from './Navbar';

export default function HeroSection() {
  return (
    <section className=" hero_section">
        <Navbar/>
      <div className="container mt-5">
        <div className="row text-center align-items-start">
          
          {/* -------- Column 1 -------- */}
          <div className="col-12 col-md-4 mb-4 mb-md-0">
            <h1 className="display-4 fw-semibold text-start ms-2 mt-3">Delicious</h1>
            <img src="./hero1.png" alt="hero1" className="img-fluid mt-3 image1" />
          </div>

          {/* -------- Column 2 -------- */}
          <div className="col-12 col-md-4 mb-4 mb-md-0  mt-5 column2 ">
            <h1 className="display-4 fw-semibold heading">Food</h1>
            <h1 className="display-4 fw-semibold">Dishes</h1>
            {/* <img src="./threelines.svg" alt="threelines" className="img-fluid mt-3 mb-2" style={{maxWidth:'100px'}} /> */}
            <img src="./logo.svg" alt="logo" className="img-fluid image2" />
          </div>

          {/* -------- Column 3 -------- */}
          <div className="col-12 col-md-4 mb-4 mb-md-0 column3">
            <img src="./hero2.png" alt="hero2" className="img-fluid mt-3 image3" />

            <h1 className="display-4 fw-semibold text-start mt-3">Dishes</h1>
          </div>

        </div>
      </div>
    </section>
  );
}
