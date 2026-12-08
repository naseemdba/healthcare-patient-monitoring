import React, { useEffect, useState } from "react";

function App() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/patients")
      .then((response) => response.json())
      .then((data) => setPatients(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #FF9933, white, #138808)",
        padding: "30px",
        fontFamily: "Segoe UI",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "15px",
          padding: "25px",
          boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            color: "#000080",
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          🏥 Healthcare Patient Monitoring System
        </h1>

        <h2 style={{ color: "#138808" }}>Patient Dashboard</h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            backgroundColor: "white",
          }}
        >
          <thead>
            <tr
              style={{
                backgroundColor: "#FF9933",
                color: "white",
              }}
            >
              <th style={thStyle}>ID</th>
              <th style={thStyle}>First Name</th>
              <th style={thStyle}>Last Name</th>
              <th style={thStyle}>Gender</th>
              <th style={thStyle}>Email</th>
            </tr>
          </thead>

          <tbody>
            {patients.map((patient) => (
              <tr key={patient.patient_id}>
                <td style={tdStyle}>{patient.patient_id}</td>
                <td style={tdStyle}>{patient.first_name}</td>
                <td style={tdStyle}>{patient.last_name}</td>
                <td style={tdStyle}>{patient.gender}</td>
                <td style={tdStyle}>{patient.email}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div
          style={{
            marginTop: "20px",
            textAlign: "center",
            color: "#000080",
            fontWeight: "bold",
          }}
        >
          Total Patients: {patients.length}
        </div>
      </div>
    </div>
  );
}

const thStyle = {
  padding: "12px",
  border: "1px solid #ddd",
};

const tdStyle = {
  padding: "12px",
  border: "1px solid #ddd",
  textAlign: "center",
};

export default App;