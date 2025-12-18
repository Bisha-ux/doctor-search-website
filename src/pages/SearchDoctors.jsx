import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";

function SearchDoctors() {
  const [specialization, setSpecialization] = useState("");
  const [city, setCity] = useState("");
  const [name, setName] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // 🔹 Back button handler
  const handleBack = () => {
    navigate(-1);
  };

  const fetchDoctors = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/doctors`, {
        params: {
          specialization,
          city,
          name,
        },
      });
      setDoctors(res.data);
      setMessage(res.data.length === 0 ? "No doctors found." : "");
    } catch (err) {
      setMessage("Error fetching doctors");
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDoctors();
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "20px auto" }}>
      {/* 🔙 Back Button */}
      <button
        onClick={handleBack}
        style={{
          marginBottom: "15px",
          padding: "6px 14px",
          borderRadius: "6px",
          border: "1px solid #cbd5e1",
          background: "#f8fafc",
          cursor: "pointer",
          fontSize: "14px",
        }}
      >
        ← Back
      </button>

      <div className="search-card">
        <h2>Search Doctors</h2>
        <p>
          Filter by specialization, city or doctor name to find the right doctor.
        </p>

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Specialization (e.g. Cardiologist)"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
          />

          <input
            type="text"
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <input
            type="text"
            placeholder="Doctor Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button type="submit">Search</button>
        </form>

        {message && <p>{message}</p>}
      </div>

      {/* Doctor cards */}
      <div className="doctor-grid">
        {doctors.map((doc) => (
          <div key={doc._id} className="doctor-card">
            <h3>{doc.name}</h3>
            <p style={{ color: "#0f766e", fontWeight: "600" }}>
              {doc.specialization}
            </p>

            <p>
              <strong>City:</strong> {doc.city}
            </p>
            <p>
              <strong>Hospital:</strong> {doc.hospitalName}
            </p>
            <p>
              <strong>Experience:</strong> {doc.experience} years
            </p>
            <p>
              <strong>Fee:</strong> ₹{doc.consultationFee}
            </p>
            <p>
              <strong>Rating:</strong> {doc.rating} ⭐
            </p>

            {doc.isAvailable && (
              <p style={{ color: "green", fontWeight: "bold" }}>Available</p>
            )}

            {doc.timeSlots && (
              <p style={{ color: "#2563eb", fontSize: "13px" }}>
                Slots: {doc.timeSlots.join(", ")}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchDoctors;
