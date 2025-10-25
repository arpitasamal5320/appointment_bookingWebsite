// src/components/MyProfile.jsx
import { useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { assets } from "../context/components/assets/assets";
import { toast } from "react-toastify";

const MyProfile = () => {
  const { userData, setUserData, token, backendUrl, loadUserProfileData } =
    useContext(AppContext);

  const [isEdit, setIsEdit] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  if (!userData) {
    return <p className="text-center my-4">Loading profile...</p>;
  }

  const updateUserProfileData = async () => {
    try {
      setSubmitting(true);

      // Prepare form data (backend expects upload.single('image') but image is optional)
      const formData = new FormData();
      formData.append("name", userData.name || "");
      formData.append("phone", userData.phone || "");
      formData.append(
        "address",
        JSON.stringify(userData.address || { line1: "", line2: "" })
      );
      formData.append("gender", userData.gender || "");
      formData.append("dob", userData.dob || "");

      // If you add an image file input later, append it here:
      // if (imageFile) formData.append('image', imageFile);

      const res = await axios.post(
        `${backendUrl}/api/user/update-profile`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ standard
            // Do NOT set Content-Type here; axios will set multipart/form-data boundary
          },
        }
      );

      const data = res.data;
      if (data.success) {
        toast.success(data.message || "Profile updated");

        // Refresh profile from backend if loader available
        if (typeof loadUserProfileData === "function") {
          await loadUserProfileData();
        } else {
          // fallback: update local state with the new values
          setUserData((prev) => ({
            ...prev,
            name: userData.name,
            phone: userData.phone,
            gender: userData.gender,
            dob: userData.dob,
            address: userData.address,
          }));
        }

        setIsEdit(false);
      } else {
        toast.error(data.message || "Failed to update profile");
      }
    } catch (err) {
      console.error("Update profile error:", err);
      toast.error(err.response?.data?.message || err.message || "Update failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container my-4">
      <div className="text-center">
        <img
          src={userData.image || assets?.defaultProfile}
          alt="Profile"
          className="rounded-circle mb-3"
          style={{ width: "150px", height: "150px", objectFit: "cover" }}
        />
      </div>

      {/* Name */}
      {isEdit ? (
        <input
          type="text"
          value={userData.name || ""}
          onChange={(e) =>
            setUserData((prev) => ({ ...prev, name: e.target.value }))
          }
          className="form-control mb-3"
          style={{ backgroundColor: "rgb(230, 230, 230)" }}
        />
      ) : (
        <p className="mb-3">{userData.name}</p>
      )}

      <hr />

      {/* CONTACT INFO */}
      <div>
        <p
          className="fw-bold p-2"
          style={{ backgroundColor: "rgb(230, 230, 230)" }}
        >
          CONTACT INFO
        </p>

        <p>Email id:</p>
        <p>{userData.email}</p>

        <p>Phone:</p>
        {isEdit ? (
          <input
            type="text"
            value={userData.phone || ""}
            onChange={(e) =>
              setUserData((prev) => ({ ...prev, phone: e.target.value }))
            }
            className="form-control mb-3"
            style={{ backgroundColor: "rgb(230, 230, 230)" }}
          />
        ) : (
          <p>{userData.phone}</p>
        )}

        <p>Address:</p>
        {isEdit ? (
          <div>
            <input
              type="text"
              value={userData.address?.line1 || ""}
              onChange={(e) =>
                setUserData((prev) => ({
                  ...prev,
                  address: { ...(prev.address || {}), line1: e.target.value },
                }))
              }
              className="form-control mb-2"
              style={{ backgroundColor: "rgb(230, 230, 230)" }}
            />
            <input
              type="text"
              value={userData.address?.line2 || ""}
              onChange={(e) =>
                setUserData((prev) => ({
                  ...prev,
                  address: { ...(prev.address || {}), line2: e.target.value },
                }))
              }
              className="form-control mb-3"
              style={{ backgroundColor: "rgb(230, 230, 230)" }}
            />
          </div>
        ) : (
          <p>
            {userData.address?.line1}
            <br />
            {userData.address?.line2}
          </p>
        )}

        <hr />

        {/* BASIC INFO */}
        <div>
          <p
            className="fw-bold p-2"
            style={{ backgroundColor: "rgb(230, 230, 230)" }}
          >
            BASIC INFO
          </p>

          <div className="mb-3">
            <p>Gender:</p>
            {isEdit ? (
              <select
                onChange={(e) =>
                  setUserData((prev) => ({ ...prev, gender: e.target.value }))
                }
                value={userData.gender || ""}
                className="form-select"
                style={{ backgroundColor: "rgb(230, 230, 230)" }}
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            ) : (
              <p>{userData.gender}</p>
            )}
          </div>

          <div className="mb-3">
            <p>Birthday:</p>
            {isEdit ? (
              <input
                type="date"
                onChange={(e) =>
                  setUserData((prev) => ({ ...prev, dob: e.target.value }))
                }
                value={userData.dob || ""}
                className="form-control"
                style={{ backgroundColor: "rgb(230, 230, 230)" }}
              />
            ) : (
              <p>{userData.dob}</p>
            )}
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="text-center mt-3">
        {/* Save Button (visible in edit mode) */}
        {isEdit && (
          <button
            type="button"
            onClick={updateUserProfileData}
            className="btn btn-success shadow me-2"
            style={{ transition: "0.3s" }}
            disabled={submitting}
            onMouseDown={(e) => (e.currentTarget.style.boxShadow = "0 0 10px #000")}
            onMouseUp={(e) =>
              (e.currentTarget.style.boxShadow = "0 .5rem 1rem rgba(0,0,0,.15)")
            }
          >
            {submitting ? "Saving..." : "Save Information"}
          </button>
        )}

        {/* Edit Button (visible in view mode) */}
        {!isEdit && (
          <button
            type="button"
            onClick={() => setIsEdit(true)}
            className="btn btn-primary shadow"
            style={{ transition: "0.3s" }}
            onMouseDown={(e) => (e.currentTarget.style.boxShadow = "0 0 10px #000")}
            onMouseUp={(e) =>
              (e.currentTarget.style.boxShadow = "0 .5rem 1rem rgba(0,0,0,.15)")
            }
          >
            Edit Information
          </button>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
