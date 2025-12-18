// seedDoctors.js
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Doctor = require("./models/Doctor");

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/doctor_search_db";

async function seedDoctors() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected");

    const filePath = path.join(__dirname, "doctor-data.json");
    const raw = fs.readFileSync(filePath, "utf-8");
    const doctors = JSON.parse(raw);

    if (!Array.isArray(doctors)) {
      console.error("❌ doctor-data.json is not an array");
      process.exit(1);
    }

    // Optional: clear existing doctors
    await Doctor.deleteMany({});
    console.log("🧹 Existing doctors cleared");

    const result = await Doctor.insertMany(doctors);
    console.log(`🎉 Inserted ${result.length} doctors successfully`);

    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding doctors:", err);
    process.exit(1);
  }
}

seedDoctors();
