import { useState, useEffect } from "react";

const API_BASE_URL = "http://localhost:5000";

function DoctorsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/v1/doctors`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch doctors");
        }
        return response.json();
      })
      .then((doctors) => {
        setData(doctors);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading doctors...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div>
      <h1>Our Doctors</h1>
      {data.map((doctor) => (
        <div key={doctor._id || doctor.id} className="doctor-card">
          <h2>{doctor.name}</h2>
          <p>Specialisation: {doctor.specialisation}</p>
          <p>Available: {doctor.available ? "Yes" : "No"}</p>
        </div>
      ))}
    </div>
  );
}

export default DoctorsPage;
