import React, { useState } from "react";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Reservation = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleReservation = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:3000/api/v1/reservation/send",
        { firstName, lastName, email, phone, date, time },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      toast.success(data.message);
      setFirstName("");
      setLastName("");
      setPhone("");
      setEmail("");
      setTime("");
      setDate("");
      navigate("/success");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <section
      className="reservation py-5"
      id="reservation"
      style={{
        background: 'url(/reserve.svg) no-repeat right/cover',
      }}
    >
      <div className="container">
        <div className="row align-items-center">
          {/* Left Image */}
          <div className="col-12 col-md-6 mb-4 mb-md-0 text-center">
            <img
              src="/reservation.png"
              alt="res"
              className="img-fluid"
              style={{ maxWidth: "550px" }}
            />
          </div>

          {/* Right Form */}
          <div className="col-12 col-md-6 d-flex justify-content-center">
            <div
              className="p-4 shadow rounded bg-white"
              style={{ maxWidth: "400px", width: "100%" }}
            >
              <h1 className="h3 text-center mb-2">MAKE A RESERVATION</h1>
              <p className="text-center text-muted mb-4">
                For Further Questions, Please Call
              </p>

              <form onSubmit={handleReservation}>
                <div className="row g-3">
                  <div className="col-6">
                    <input
                      type="text"
                      className="form-control border-0 border-bottom rounded-0"
                      placeholder="First Name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="text"
                      className="form-control border-0 border-bottom rounded-0"
                      placeholder="Last Name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-6">
                    <input
                      type="date"
                      className="form-control border-0 border-bottom rounded-0"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="time"
                      className="form-control border-0 border-bottom rounded-0"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <input
                      type="email"
                      className="form-control border-0 border-bottom rounded-0"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <input
                      type="number"
                      className="form-control border-0 border-bottom rounded-0"
                      placeholder="Phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-outline-dark rounded-pill d-flex align-items-center gap-2 mx-auto mt-4"
                >
                  RESERVE NOW <HiOutlineArrowNarrowRight />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
