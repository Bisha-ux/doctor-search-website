// models/Doctor.js
const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    specialization: { type: String, required: true, trim: true },
    experience: { type: Number, default: 0 },
    city: { type: String, required: true, trim: true },
    hospitalName: { type: String, trim: true },
    consultationFee: { type: Number, default: 0 },
    rating: { type: Number, min: 1, max: 5, default: 4 },
    isAvailable: { type: Boolean, default: true },
    timeSlots: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);
