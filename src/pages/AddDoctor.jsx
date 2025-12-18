// src/pages/AddDoctor.jsx

import { useState } from "react";
import axios from "axios";
import API_BASE_URL from "../api";

function AddDoctor() {
  const [form, setForm] = useState({
    name: "",
    specialization: "",
    city: "",
    hospitalName: "",
    experience: "",
    consultationFee: "",
    rating: "",
    timeSlots: "",
  });

  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const payload = {
        ...form,
        experience: Number(form.experience),
        consultationFee: Number(form.consultationFee),
        rating: Number(form.rating),
        timeSlots: form.timeSlots.split(",").map((s) => s.trim()),
      };

      await axios.post(`${API_BASE_URL}/api/doctors`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMessage("Doctor added successfully!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "30px auto" }}>
      <h2>Add Doctor</h2>

      <form onSubmit={handleAddDoctor}>
        <div style={{ marginBottom: "10px" }}>
          <label>Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Specialization</label>
          <input
            name="specialization"
            value={form.specialization}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>City</label>
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Hospital Name</label>
          <input
            name="hospitalName"
            value={form.hospitalName}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Experience (Years)</label>
          <input
            name="experience"
            value={form.experience}
            onChange={handleChange}
            type="number"
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Consultation Fee</label>
          <input
            name="consultationFee"
            value={form.consultationFee}
            onChange={handleChange}
            type="number"
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Rating</label>
          <input
            name="rating"
            value={form.rating}
            onChange={handleChange}
            type="number"
            step="0.1"
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Time Slots (comma separated)</label>
          <input
            name="timeSlots"
            value={form.timeSlots}
            onChange={handleChange}
            placeholder="e.g. 10:00 AM - 12:00 PM, 6:00 PM - 8:00 PM"
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            background: "#0f172a",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Add Doctor
        </button>
      </form>

      {message && <p style={{ marginTop: "15px" }}>{message}</p>}
    </div>
  );
}

export default AddDoctor;
