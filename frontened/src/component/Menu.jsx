import React from "react";
import { data } from "../restApi.json";

const Menu = () => {
  return (
    <section className="menu py-5" id="menu">
      <div className="container">
        {/* Heading Section */}
        <div className="text-center mb-5">
          <h1 className="display-4 fw-semibold">POPULAR DISHES</h1>
          <p className="text-muted fs-6">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fuga, iusto
            dolorem! Voluptatibus ipsum nam mollitia architecto. Soluta pariatur eius
            et recusandae veritatis. Quasi, et molestias!
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="row g-4">
          {data[0].dishes.map((element) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex flex-column align-items-center text-center"
              key={element.id}
            >
              <div className="card border-0">
                <div className="position-relative">
                  <img
                    src={element.image}
                    alt={element.title}
                    className="img-fluid rounded mb-3"
                  />
                  <button className="btn btn-dark position-absolute top-0 start-0 m-3">
                    {element.category}
                  </button>
                </div>
                <h3 className="h5 fw-semibold">{element.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
