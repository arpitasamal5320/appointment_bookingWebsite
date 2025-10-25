import React, { useState } from "react";
import { Link } from "react-router-dom";
import { specialityData } from "./assets/assets";

export const SpecialityMenue = () => {
  return (
    <div className="container my-5">
      <div id="speciality" className="text-center">
        <h1 className="mb-3">Find by Speciality</h1>
        <p className="mb-4">
          Simply browse through our extensive list of trusted doctors
        </p>

        <div className="d-flex flex-wrap justify-content-center gap-4">
          {specialityData.map((item, index) => (
            <HoverLink key={index} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

// Separate component to handle hover
const HoverLink = ({ item }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Link onClick={()=>scrollTo(0,0)}
      to={`/doctors/${item.speciality}`}
      className="text-center"
      style={{
        flex: "0 0 auto",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        transition: "transform 0.3s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={item.image}
        alt={item.speciality}
        className="img-fluid rounded shadow-sm"
        style={{ width: "150px", height: "150px", objectFit: "cover" }}
      />
      <p className="mt-2">{item.speciality}</p>
    </Link>
  );
};

export default SpecialityMenue;
