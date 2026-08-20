function AppointmentCard({ patientName, doctorName, date, timeSlot, status }) {
  const statusClass =
    status === "confirmed"
      ? "status-confirmed"
      : status === "cancelled"
      ? "status-cancelled"
      : "status-pending";

  return (
    <div className="appointment-card">
      <h2>{patientName}</h2>
      <p>Doctor: {doctorName}</p>
      <p>Date: {date}</p>
      <p>Time Slot: {timeSlot}</p>
      <p>
        Status: <span className={statusClass}>{status}</span>
      </p>
    </div>
  );
}

export default AppointmentCard;
