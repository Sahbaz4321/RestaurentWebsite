import React, { useState } from "react";
import { data } from "../restApi.json";
import { Link } from "react-scroll";
import { GiHamburgerMenu } from "react-icons/gi";
import '../css/Navbar.css';

const Navbar = () => {
  const [show, setShow] = useState(false);

  return (
    <div className="navbar-border ">
    <nav className="navbar navbar-expand-md navbar-light bg-light bg-transparent navbar-border  " >
      <div className="container">
        {/* Logo */}
        <a className="navbar-brand fw-bold fs-3" href="#">
          Sahbaz
        </a>

        {/* Hamburger button for small screens */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setShow(!show)}
        >
          <GiHamburgerMenu />
        </button>

        {/* Navbar links */}
        <div
          className={`collapse navbar-collapse ${show ? "show" : ""}`}
        >
          <ul className="navbar-nav ms-auto mb-2 mb-md-0">
            {data[0].navbarLinks.map((element) => (
              <li className="nav-item" key={element.id}>
                <Link
                  to={element.link}
                  spy={true}
                  smooth={true}
                  duration={500}
                  className="nav-link"
                  onClick={() => setShow(false)}
                >
                  {element.title}
                </Link>
              </li>
            ))}
            <li className="nav-item">
              <button className="btn btn-outline-dark ms-md-3 mt-2 mt-md-0">
                OUR MENU
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
      
    </div>

  );
};

export default Navbar;
