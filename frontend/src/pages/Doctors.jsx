

import React, { useState, useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const navigate = useNavigate();
  const { speciality } = useParams();
  const { doctors } = useContext(AppContext);

  const [filterDoc, setFilterDoc] = useState([]);

  // Filter doctors based on speciality from URL
  useEffect(() => {
    if (speciality) {
      setFilterDoc(
        doctors.filter(
          (doc) =>
            doc.speciality.toLowerCase() ===
            decodeURIComponent(speciality).toLowerCase()
        )
      );
    } else {
      // ✅ Show all doctors when no speciality is selected
      setFilterDoc(doctors);
    }
  }, [doctors, speciality]);

  return (
    <div className="container-fluid py-4">
      <div>
        <p className="fw-bold fs-5 text-center mb-4">
          BROWSE THROUGH THE DOCTORS SPECIALIST
        </p>
      </div>

      <div className="row">
        {/* LEFT SIDE BUTTONS */}
        <div className="col-12 col-md-3 mb-3">
          <div className="d-flex flex-md-column flex-wrap gap-2">
            {[
              "general physician",
              "gynecologist",
              "dermatologist",
              "pediatricians",
              "neurologist",
              "gastroenterologist",
            ].map((spec, index) => (
              <button
                key={index}
                className={`btn ${
                  speciality?.toLowerCase() === spec.toLowerCase()
                    ? "btn-primary"
                    : "btn-outline-primary"
                }`}
                onClick={() =>
                  speciality?.toLowerCase() === spec.toLowerCase()
                    ? navigate("/doctors") // ✅ if same button clicked again, reset -> show all
                    : navigate(`/doctors/${spec}`)
                }
              >
                {spec}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE: Doctors list */}
        <div className="col-12 col-md-9">
          <div className="row">
            {filterDoc.length > 0 ? (
              filterDoc.map((item, index) => (
                <div
                  onClick={() => navigate(`/appointment/${item._id}`)}
                  key={index}
                  className="col-12 col-sm-6 col-lg-4 mb-3"
                >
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
                        width: "100px",
                        height: "100px",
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
                      <p className="mb-1 fw-bold">{item.name}</p>
                      <p className="mb-0 text-muted">{item.speciality}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center">
                No doctors found for this speciality
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Doctors;
