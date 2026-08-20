import { useState } from "react";

function BookingPage() {
  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");

  return (
    <div>
      <h1>Book an Appointment</h1>
      <form>
        <div>
          <label>Patient Name</label>
          <input
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
          />
        </div>
        <div>
          <label>Doctor Name</label>
          <input
            type="text"
            value={doctorName}
            onChange={(e) => setDoctorName(e.target.value)}
          />
        </div>
        <div>
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div>
          <label>Time Slot</label>
          <input
            type="text"
            placeholder="e.g. 10:00 AM - 10:30 AM"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
          />
        </div>
      </form>

      <h3>Appointment Preview</h3>
      <p>Patient: {patientName}</p>
      <p>Doctor: {doctorName}</p>
      <p>Date: {date}</p>
      <p>Time Slot: {timeSlot}</p>
    </div>
  );
}

export default BookingPage;
