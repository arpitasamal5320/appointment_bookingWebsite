//import { assets, doctors } from "../assets/assets";
import { assets } from "../context/components/assets/assets";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const MyAppointments = () => {
  const { backendUrl, token } = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);

  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/user/appointments", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        // Optional: make docData available directly for easier access
        const updatedAppointments = data.appointments.map(item => ({
          ...item,
          docData: item.docData || {},
        }));
        setAppointments(updatedAppointments);
        console.log(updatedAppointments);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };


const cancelAppointment = async (appointmentId) => {
  try {
    const { data } = await axios.post(
      backendUrl + '/api/user/cancel-appointment',
      { appointmentId },
      {
        headers: { Authorization: `Bearer ${token}` } // removed extra )
      }
    );
    
    if(data.success){
      toast.success(data.message)
      getUserAppointments() // Refresh the appointments list after cancellation
    }
    else{
      toast.error(data.message)
    }
  } catch (error) {
    console.error('Error cancelling appointment:', error.response?.data || error.message);
  }
};

  
  
  
  
  
  
  useEffect(() => {
    if (token) {
      getUserAppointments();
    }
  }, [token]);

  return (
    <div className="container-fluid" style={{ paddingTop: "20px" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
        My Appointments
      </h2>

      {appointments.length > 0 ? (
        appointments.map((item, index) => (
          <div key={index} style={{ marginBottom: "20px" }}>
            <div className="container">
              <div className="row">
                {/* Doctor Image */}
                <div
                  className="col-md-4 col-sm-12"
                  style={{
                    backgroundColor: "#b6bdbeff",
                    padding: "20px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <img
                    src={item.docData.image || assets.profile_pic}
                    alt={item.docData.name || "Doctor"}
                    style={{
                      width: "300px",
                      height: "300px",
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                  />
                </div>

                {/* Doctor Details */}
                <div
                  className="col-md-4 col-sm-12"
                  style={{ backgroundColor: "#f3f7f8ff", padding: "20px" }}
                >
                  <p><strong>Name:</strong> {item.docData.name || "N/A"}</p>
                  <p><strong>Speciality:</strong> {item.docData.speciality || "N/A"}</p>
                  <p><strong>Address:</strong></p>
                  <p>{item.docData.address?.line1 || "N/A"}</p>
                  <p>{item.docData.address?.line2 || "N/A"}</p>
                  <p><strong>Date & Time:</strong> {item.slotDate} | {item.slotTime}</p>
                </div>
 {/* Action Buttons */}
                <div
                  className="col-md-4 col-sm-12"
                  style={{
                    backgroundColor: "#f3f7f8ff",
                    padding: "20px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: "10px",
                  }}
                >
                  {!item.cancelled ? (
                    <>
                      <button className="btn btn-primary">Pay Online</button>
                      <button
                        onClick={() => cancelAppointment(item._id)}
                        className="btn btn-danger"
                      >
                        Cancel Appointment
                      </button>
                    </>
                  ) : (
                    <p style={{ color: "red", fontWeight: "bold" }}>
                      Appointment Cancelled
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p>No appointments found.</p>
      )}
    </div>
               
  );
};

export default MyAppointments;
