import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../AppContext";

import { useNavigate } from "react-router-dom";

const RelatedDoctors = ({ speciality, docId }) => {
  const { doctors } = useContext(AppContext);
  const navigate = useNavigate();

  // state variable to store related doctors
  const [relDoc, setRelDocs] = useState([]);

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      const doctorsData = doctors.filter(
        (doc) =>
          doc.speciality.toLowerCase() === speciality.toLowerCase() &&
          doc._id !== docId
      );
      setRelDocs(doctorsData);

      // 🛠 Debugging log
      console.log("Filtered related doctors:", doctorsData);
    }
  }, [doctors, speciality, docId]);

  return (
    <div className="mt-5">
      <div className="text-center">
        <h1>
          <b>Related Doctors </b>
        </h1>
        <p>Simply browse through our extensive list of trusted doctors</p>
      </div>

      <div className="container">
        <div className="row flex-wrap">
          {relDoc.length > 0 ? (
            relDoc.slice(0, 5).map((item, index) => (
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
                    cursor: "pointer",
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
            ))
          ) : (
            <p className="text-center text-muted">No related doctors found.</p>
          )}
        </div>

        <div className="text-center">
          <button
            onClick={() => {
              navigate("/doctors");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="btn btn-primary mt-3"
          >
            More
          </button>
        </div>
      </div>
    </div>
  );
};

export default RelatedDoctors;
