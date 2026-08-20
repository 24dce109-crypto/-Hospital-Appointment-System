const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Patient = require("./models/Patient");
const Doctor = require("./models/Doctor");
const Appointment = require("./models/Appointment");

const app = express();
app.use(cors());
app.use(express.json());

// ---------- Global Request Logger Middleware ----------
function requestLogger(req, res, next) {
  const timestamp = new Date().toISOString();
  console.log(`[${req.method}] ${req.originalUrl} [${timestamp}]`);
  next();
}
app.use(requestLogger);

// ---------- MongoDB Connection ----------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err.message));

// Seed a few doctors if the collection is empty, so GET /api/v1/doctors
// has data to return right after a fresh clone + npm install.
async function seedDoctors() {
  const count = await Doctor.countDocuments();
  if (count === 0) {
    await Doctor.insertMany([
      { name: "Dr. Ansh Patel", specialisation: "Cardiology", available: true },
      { name: "Dr. Riya Shah", specialisation: "Dermatology", available: false },
      { name: "Dr. Kabir Mehta", specialisation: "Orthopedics", available: true }
    ]);
    console.log("Seeded default doctors");
  }
}
mongoose.connection.once("open", seedDoctors);

// ---------- Routes ----------

// GET all appointments
app.get("/api/v1/appointments", async (req, res, next) => {
  try {
    const appointments = await Appointment.find()
      .populate("patientId", "name email")
      .populate("doctorId", "name specialisation");
    res.status(200).json(appointments);
  } catch (err) {
    next(err);
  }
});

// POST a new appointment
app.post("/api/v1/appointments", async (req, res) => {
  try {
    const { patientId, doctorId, date, timeSlot, status, reason } = req.body;

    if (!patientId || !doctorId || !date || !timeSlot) {
      return res.status(400).json({
        success: false,
        message: "patientId, doctorId, date and timeSlot are required"
      });
    }

    const appointment = await Appointment.create({
      patientId,
      doctorId,
      date,
      timeSlot,
      status,
      reason
    });

    res.status(201).json(appointment);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: Object.values(err.errors).map((e) => e.message)
      });
    }
    res.status(500).json({ success: false, message: "Failed to create appointment" });
  }
});

// GET all doctors
app.get("/api/v1/doctors", async (req, res, next) => {
  try {
    const doctors = await Doctor.find();
    res.status(200).json(doctors);
  } catch (err) {
    next(err);
  }
});

// GET all patients (helper endpoint, not required by the exam but useful for testing)
app.get("/api/v1/patients", async (req, res, next) => {
  try {
    const patients = await Patient.find();
    res.status(200).json(patients);
  } catch (err) {
    next(err);
  }
});

// POST a new patient (helper endpoint for creating test data)
app.post("/api/v1/patients", async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json(patient);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: Object.values(err.errors).map((e) => e.message)
      });
    }
    res.status(500).json({ success: false, message: "Failed to create patient" });
  }
});

// ---------- 404 handler ----------
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// ---------- Global Error Handling Middleware (must be last) ----------
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
