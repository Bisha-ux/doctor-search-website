// routes/doctorRoutes.js
const express = require("express");
const Doctor = require("../models/Doctor");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// ADD DOCTOR (Admin Only)
router.post("/", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Access denied" });

    const newDoctor = await Doctor.create(req.body);
    res.status(201).json(newDoctor);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// SEARCH DOCTORS
router.get("/", async (req, res) => {
  try {
    const { specialization, city, name } = req.query;

    const filter = {};

    if (specialization)
      filter.specialization = { $regex: specialization, $options: "i" };

    if (city) filter.city = { $regex: city, $options: "i" };

    if (name) filter.name = { $regex: name, $options: "i" };

    const doctors = await Doctor.find(filter);
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET SINGLE DOCTOR
router.get("/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Not found" });
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
