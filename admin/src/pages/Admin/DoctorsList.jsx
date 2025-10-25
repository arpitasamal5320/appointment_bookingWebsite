import React, { useContext, useEffect, useState } from 'react'
import { AdminContext } from '../../context/AdminContext'
import 'bootstrap/dist/css/bootstrap.min.css';

const DoctorsList = () => {
  const { doctors, aToken, getAllDoctors, changeAvailability } = useContext(AdminContext);

   // hover state per image

  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    if (aToken) {
      getAllDoctors();
    }
  }, [aToken]);

  return (
    <div>
      <h1>All doctors</h1>
      <div className="container">
        <div className="row">
          {doctors.map((item, index) => {
            
            return (
              <div
                className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4"
                key={index}
              >
                {/* Responsive: 1 per row on mobile, 2 on small screens, 3 on medium, 4 on large */}
                <div className="card p-2 text-center h-100">
                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.name}
                    style={{
                      height: "190px",
                      objectFit: "cover",
                      backgroundColor:
                     hoveredIndex === index ? "lightgrey" : "transparent", // hover effect
                      transition: "background-color 0.3s ease"
                    }}
                    onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  />
                  <div className="card-body">
                    <p className="text-primary fs-3" >{item.name}</p>
                    <p>{item.speciality}</p>
                    <div className="d-flex align-items-center justify-content-center">
                      <input onChange={() => changeAvailability(item._id)} type="checkbox" checked={item.available}  />
                      <p className="mb-0 ms-2">Available</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DoctorsList;
