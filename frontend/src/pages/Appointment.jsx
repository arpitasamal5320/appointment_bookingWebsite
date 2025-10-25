
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RelatedDoctors from "../context/components/RelatedDoctors";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, backendUrl, token, getAllDoctorsData } = useContext(AppContext);

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const [docInfo, setDocInfo] = useState(null);
  const [btnClicked, setBtnClicked] = useState(false);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0); // default first day selected
  const [slotTimeState, setSlotTimeState] = useState(null); // selected slot
  const [hoverIndex, setHoverIndex] = useState(null);

  const navigate = useNavigate();

  // Fetch doctor info
  useEffect(() => {
    if (doctors && docId) {
      const docinfo = doctors.find((doc) => doc._id === docId);
      setDocInfo(docinfo);
    }
  }, [doctors, docId]);

  // Book appointment function
  const bookAppointment = async () => {
    if (!token) {
      toast.warn("Please login to book appointment");
      navigate("/login");
      return;
    }

    try {
      const date = docSlots[slotIndex][0].datetime;
      let day = date.getDate();
      let month = date.getMonth() + 1; // Months are zero-based
      let year = date.getFullYear();
      const slotDate = day + "_" + month + "_" + year;

      // Convert slotTimeState to "HH:MM" string
      const slotTime = slotTimeState.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

         
      const { data } = await axios.post(
        backendUrl + "/api/user/book-appointment",
        { docId, slotDate, slotTime },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success(data.message);
        getAllDoctorsData();
        navigate("/my-appointments");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Error booking appointment");
    }
  };

  // Generate available slots for 7 days
  const getAvailableSlots = () => {
    const today = new Date();
    let allSlots = [];

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);
      currentDate.setHours(10, 0, 0, 0); // start at 10 AM

      const endTime = new Date(currentDate);
      endTime.setHours(20, 0, 0, 0); // end at 8 PM

      let timeSlots = [];
      while (currentDate < endTime) {
        const slotTime = new Date(currentDate);



        // For today, enforce 1-hour minimum booking
        if (
          slotTime.toDateString() === today.toDateString() &&
          slotTime.getTime() <= today.getTime() + 60 * 60 * 1000
        ) {
          currentDate.setMinutes(currentDate.getMinutes() + 30);
          continue; // skip this slot
        }

        timeSlots.push({
          datetime: new Date(slotTime),
          time: slotTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        });

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      allSlots.push(timeSlots);
    }

    setDocSlots(allSlots);
  };

  useEffect(() => {
    if (docInfo) getAvailableSlots();
  }, [docInfo]);

  return (
    docInfo && (
      <div className="container py-4">
        <div className="row g-3">
          {/* Left side: Doctor's Image */}
           <div
            className="col-md-4 text-center p-3"
            style={{
              backgroundColor: "hsla(0, 20%, 97%, 0.90)",
              border: "1px solid #ccc",
              borderRadius: "8px",
            }}
          >
            <img
              src={docInfo.image}
              alt={docInfo.name}
              className="img-fluid rounded"
              style={{
                maxHeight: "300px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
          </div> 

          {/* Right side: Doctor's Details */}
          <div
            className="col-md-8 p-3"
            style={{
              backgroundColor: "hsla(0, 20%, 97%, 0.90)",
              border: "1px solid #ccc",
              borderRadius: "8px",
            }}
          >
            <h2>{docInfo.name}</h2>
            <p className="text-muted d-flex align-items-center gap-2">
              <span>{docInfo.speciality}</span>
              <i className="bi bi-check-circle-fill text-primary"></i>
              <span>{docInfo.experience}</span>
            </p>

            <p>
              <strong>About:</strong> {docInfo.about}
            </p>
            <p>
              <strong>Consultation Fee:</strong> Rs.{docInfo.fees}
            </p>
          </div>
        </div>

        {/* Booking slots */}
        <div className="container mt-5">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 text-center">
              <h3>Booking Slots</h3>
              <div className="d-flex flex-wrap justify-content-center gap-3 ms-5">
                {docSlots.length > 0 &&
                  docSlots.map((item, index) => {
                    const isSelected = slotIndex === index;
                    const isHovered = hoverIndex === index;

                    return (
                      <div
                        key={index}
                        className="text-center px-3 py-2 cursor-pointer rounded-pill"
                        onClick={() => setSlotIndex(index)}
                        onMouseEnter={() => setHoverIndex(index)}
                        onMouseLeave={() => setHoverIndex(null)}
                        style={{
                          minWidth: "60px",
                          backgroundColor: isSelected
                            ? "#0d6efd"
                            : isHovered
                            ? "#0d6efd"
                            : "#f8f9fa",
                          color: isSelected || isHovered ? "white" : "black",
                          transition: "0.3s ease",
                          cursor: "pointer",
                        }}
                      >
                        <p className="mb-0">
                          {item[0] && daysOfWeek[item[0].datetime.getDay()]}
                        </p>
                        <p className="mb-0">{item[0] && item[0].datetime.getDate()}</p>
                      </div>
                    );
                  })}
              </div>

              {/* Time slots as clickable buttons */}
              <div className="d-flex flex-wrap gap-2 mt-3" style={{ marginLeft: "150px" }}>
                {slotIndex !== null &&
                  docSlots[slotIndex]?.map((item, index) => {
                    const slotTime = new Date(item.datetime);
                    const now = new Date();

                    // For today, only allow slots at least 1 hour from now
                    if (
                      slotTime.toDateString() === now.toDateString() &&
                      slotTime.getTime() <= now.getTime() + 60 * 60 * 1000
                    ) {
                      return null;
                    }

                    const formattedTime = slotTime.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    });

                    const isSelectedSlot =
                      slotTimeState?.toTimeString() === slotTime.toTimeString();

                    return (
                      <button
                        key={index}
                        onClick={() => setSlotTimeState(slotTime)}
                        className={`px-3 py-1 rounded-pill border ${
                          isSelectedSlot ? "bg-primary text-white" : "bg-light text-dark"
                        }`}
                        style={{ cursor: "pointer", minWidth: "80px" }}
                      >
                        {formattedTime.toLowerCase()}
                      </button>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>

        {/* Booking button */}
        <div style={{ marginLeft: "390px", marginTop: "30px" }}>
          <button
            onClick={bookAppointment}
            type="button"
            className="btn btn-primary hover-shadow rounded-pill"
          >
            book appointment for loved ones
          </button>
        </div>

        {/* Listing related doctors */}
        {/* <RelatedDoctors docId={docId} speciality={docInfo.speciality}/> */}
      </div>
    )
  );
};

export default Appointment;
