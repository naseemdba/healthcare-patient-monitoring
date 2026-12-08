import React, { useEffect, useState } from "react";

// Single place for the backend address.
// If you add "proxy": "http://127.0.0.1:5000" to package.json, change this to "".
const API_BASE = "http://127.0.0.1:5000";

/**
 * Fetch one endpoint and always return a plain array.
 * Returns [] instead of throwing when an optional endpoint is unavailable,
 * so one broken route cannot blank the whole dashboard.
 */
async function getJSON(path, { required = false } = {}) {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    if (required) throw new Error(`${path} responded ${response.status}`);
    console.warn(`${path} responded ${response.status} - rendering as empty.`);
    return [];
  }
  const data = await response.json();
  // Accept either a bare array or a wrapped object such as { patients: [...] }.
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object") {
    const inner = Object.values(data).find((v) => Array.isArray(v));
    if (inner) return inner;
  }
  return [];
}

/** Turn "patient_id" into "Patient ID" for column headings. */
function prettyKey(key) {
  return String(key)
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Generic table. Pass `columns` for a fixed set/order of fields,
 * or pass null to derive the columns from the first row returned.
 */
function DataTable({ rows, columns, emptyText }) {
  const keys =
    columns && columns.length
      ? columns
      : rows && rows.length
      ? Object.keys(rows[0])
      : [];

  if (!rows || !rows.length) {
    return <p style={{ color: "#666" }}>{emptyText || "No records returned."}</p>;
  }

  return (
    <table style={{ width: "100%", borderCollapse: "collapse", backgroundColor: "white" }}>
      <thead>
        <tr style={{ backgroundColor: "#FF9933", color: "white" }}>
          {keys.map((key) => (
            <th key={key} style={thStyle}>
              {prettyKey(key)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr
            key={
              row.patient_id ??
              row.doctor_id ??
              row.consultation_id ??
              row.metric_id ??
              index
            }
          >
            {keys.map((key) => (
              <td key={key} style={tdStyle}>
                {row[key] === null || row[key] === undefined ? "-" : String(row[key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Section({ title, rows, columns, emptyText, countLabel }) {
  return (
    <section style={{ marginTop: "35px" }}>
      <h2 style={{ color: "#138808" }}>{title}</h2>
      <DataTable rows={rows} columns={columns} emptyText={emptyText} />
      <div
        style={{
          marginTop: "12px",
          color: "#000080",
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        {countLabel}: {rows.length}
      </div>
    </section>
  );
}

function App() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [consultations, setConsultations] = useState([]);
  const [metrics, setMetrics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    // Every endpoint gets its own request AND its own handler, and all four are
    // awaited together. Each setter now receives the data that belongs to it.
    Promise.all([
      getJSON("/patients", { required: true }),
      getJSON("/doctors"),
      getJSON("/consultations"),
      getJSON("/health-metrics"),
    ])
      .then(([patientsData, doctorsData, consultationsData, metricsData]) => {
        if (cancelled) return;
        setPatients(patientsData);
        setDoctors(doctorsData);
        setConsultations(consultationsData);
        setMetrics(metricsData);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error(err);
        setError(
          `Could not reach the API at ${API_BASE}. Check that the Flask server is running and that flask-cors allows this origin (${err.message}).`
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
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
        <h1 style={{ color: "#000080", textAlign: "center", marginBottom: "30px" }}>
          🏥 Sham's Healthcare Patient Monitoring System
        </h1>

        {loading && (
          <p style={{ textAlign: "center", color: "#000080" }}>Loading data…</p>
        )}

        {error && (
          <p
            style={{
              color: "#a40000",
              backgroundColor: "#ffe9e9",
              border: "1px solid #f0b4b4",
              borderRadius: "8px",
              padding: "12px",
            }}
          >
            {error}
          </p>
        )}

        {!loading && (
          <>
            <Section
              title="Patient Dashboard"
              rows={patients}
              columns={["patient_id", "first_name", "last_name", "gender", "email"]}
              emptyText="No patients returned from /patients."
              countLabel="Total Patients"
            />

            {/* columns={null} -> the table reads its columns from the API rows,
                so these three sections work whatever field names the backend uses. */}
            <Section
              title="Doctors"
              rows={doctors}
              columns={null}
              emptyText="No doctors returned from /doctors."
              countLabel="Total Doctors"
            />

            <Section
              title="Consultations"
              rows={consultations}
              columns={null}
              emptyText="No consultations returned from /consultations."
              countLabel="Total Consultations"
            />

            <Section
              title="Health Metrics"
              rows={metrics}
              columns={null}
              emptyText="No health metrics returned from /health-metrics."
              countLabel="Total Health Metrics"
            />
          </>
        )}
      </div>
    </div>
  );
}

const thStyle = {
  padding: "12px",
  border: "1px solid #ddd",
  textAlign: "left",
};

const tdStyle = {
  padding: "12px",
  border: "1px solid #ddd",
  textAlign: "center",
};

export default App;
