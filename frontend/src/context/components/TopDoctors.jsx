import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../AppContext";

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  return (
    <div>
      <div className="text-center">
        <h1><b>Top Doctors To Book</b></h1>
        <p>Simply browse through our extensive list of trusted doctors </p>
      </div>

      <div className="container">
        <div className="row flex-wrap">
          {doctors.slice(0, 10).map((item, index) => (
            <div
              onClick={() => navigate(`/appointment/${item._id}`)}
              key={index}
              className="col-12 col-md-6 col-lg-4 mb-3"
            >
              {/* card wrapper */}
              <div
                className="d-flex align-items-center border rounded p-3 h-100"
                style={{
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 15px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="img-fluid rounded me-3"
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                  }}
                />
                <div>
                  <div className="d-flex align-items-center mb-1">
                    <div
                      className="rounded-circle bg-success me-2"
                      style={{ width: "10px", height: "10px" }}
                    ></div>
                    <p className="text-success fw-bold mb-0">Available</p>
                  </div>
                  <p className="mb-1">{item.name}</p>
                  <p className="mb-0">{item.speciality}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => {
              navigate("/doctors");
              window.scrollTo({ top: 0, behavior: "smooth" }); // 👈 smooth scroll
            }}
            className="btn btn-primary mt-3"
          >
            more
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopDoctors;
