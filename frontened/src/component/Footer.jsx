import React from "react";

const Footer = () => {
  return (
    <footer className="bg-light py-4">
      <div className="container">
        {/* पहला Banner */}
        <div className="row border-bottom pb-3 mb-3">
          <div className="col-md-6 text-center text-md-start">
            <h4 className="mb-0">Sahbaz</h4>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <p className="mb-0">Z6 Gulshan-e-Maymar, Karachi</p>
            <p className="mb-0">Open: 05:00 PM - 12:00 AM</p>
          </div>
        </div>

        {/* दूसरा Banner */}
        <div className="row">
          <div className="col-md-6 text-center text-md-start">
            <p className="mb-0">Developed By CODEWITHSAHBAZ</p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <p className="mb-0">All Rights Reserved By CodeWithSAHBAZ.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
