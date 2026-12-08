import React, { useEffect, useState } from "react";

// Single place for the backend address.
// If you add "proxy": "http://127.0.0.1:5000" to package.json, change this to "".
const API_BASE = "http://127.0.0.1:5000";

/* ------------------------------------------------------------------
   Colour scheme: the flag of Oman — red, white and green.
   All shades are declared once here so the look can be tuned in one place.
------------------------------------------------------------------- */
const FLAG = {
  red: "#C8102E",       // flag red — header, table headings
  redDark: "#9C0B22",   // depth / table header rules
  green: "#00843D",     // flag green — section headings, totals
  greenDark: "#00682F",
  white: "#FFFFFF",     // flag white — page and card background
  ink: "#2B2B2B",       // body text on white
  softRed: "#FCEBEF",   // red wash for banners and alternating rows
  softGreen: "#EAF5EE", // green wash for the page base
  line: "#EFD7DC",      // table rules and card outline
};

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

/**
 * Live date and time, pinned to the top-right corner of the header.
 * Re-renders once a second and clears its timer when the page unmounts.
 */
function LiveClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dateLabel = now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const timeLabel = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  return (
    <div style={{ textAlign: "right", color: FLAG.white, minWidth: "240px" }}>
      <div style={{ fontSize: "1.05rem", fontWeight: 700, letterSpacing: "0.4px" }}>
        {dateLabel}
      </div>
      <div
        style={{
          marginTop: "5px",
          display: "inline-block",
          backgroundColor: FLAG.white,
          color: FLAG.red,
          fontWeight: 700,
          padding: "3px 14px",
          borderRadius: "999px",
        }}
      >
        {timeLabel}
      </div>
    </div>
  );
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
    return <p style={{ color: FLAG.red }}>{emptyText || "No records returned."}</p>;
  }

  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        backgroundColor: FLAG.white,
        border: `1px solid ${FLAG.line}`,
      }}
    >
      <thead>
        <tr style={{ backgroundColor: FLAG.red, color: FLAG.white }}>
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
            style={{
              backgroundColor: index % 2 === 1 ? FLAG.softRed : FLAG.white,
            }}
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
      <h2
        style={{
          color: FLAG.green,
          borderLeft: `6px solid ${FLAG.green}`,
          paddingLeft: "10px",
        }}
      >
        {title}
      </h2>
      <DataTable rows={rows} columns={columns} emptyText={emptyText} />
      <div
        style={{
          marginTop: "12px",
          color: FLAG.white,
          backgroundColor: FLAG.green,
          fontWeight: "bold",
          textAlign: "center",
          padding: "8px",
          borderRadius: "8px",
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
        background: `linear-gradient(to bottom, ${FLAG.white} 0%, ${FLAG.softGreen} 100%)`,
        padding: "30px",
        fontFamily: "Segoe UI",
        color: FLAG.ink,
      }}
    >
      <div
        style={{
          backgroundColor: FLAG.white,
          borderRadius: "15px",
          padding: "25px",
          border: `1px solid ${FLAG.line}`,
          borderTop: `6px solid ${FLAG.red}`,
          boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
        }}
      >
        {/* Header: title on the left, live date + time in the top-right corner. */}
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "15px",
            backgroundColor: FLAG.red,
            borderRadius: "12px",
            padding: "16px 22px",
          }}
        >
          <h1 style={{ color: FLAG.white, margin: 0, fontSize: "1.6rem" }}>
            🏥 SHAM's Healthcare Patient Monitoring System
          </h1>
          <LiveClock />
        </header>

        {/* Decorative stripe in the order the Omani flag reads: white, red, green. */}
        <div
          style={{
            display: "flex",
            height: "6px",
            margin: "10px 0 25px",
            borderRadius: "3px",
            overflow: "hidden",
          }}
        >
          <div style={{ flex: 1, backgroundColor: FLAG.white, border: `1px solid ${FLAG.line}` }} />
          <div style={{ flex: 1, backgroundColor: FLAG.red }} />
          <div style={{ flex: 1, backgroundColor: FLAG.green }} />
        </div>

        {loading && (
          <p style={{ textAlign: "center", color: FLAG.green, fontWeight: "bold" }}>
            Loading data…
          </p>
        )}

        {error && (
          <p
            style={{
              color: FLAG.redDark,
              backgroundColor: FLAG.softRed,
              border: `1px solid ${FLAG.red}`,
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
  border: `1px solid ${FLAG.redDark}`,
  textAlign: "left",
  letterSpacing: "0.3px",
};

const tdStyle = {
  padding: "12px",
  border: `1px solid ${FLAG.line}`,
  textAlign: "center",
  color: FLAG.ink,
};

export default App;
