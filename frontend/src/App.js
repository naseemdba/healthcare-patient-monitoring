import React, { useCallback, useEffect, useState } from "react";

/* ================================================================== *
 *  Healthcare Patient Monitoring System                              *
 *  Theme: Oman flag (red #C8102E / white / green #00843D)            *
 *  Reads AND inserts: /patients /doctors /consultations              *
 *                     /health-metrics                                *
 *                                                                   *
 *  The insert forms POST JSON to the same base URL the tables read   *
 *  from. The `name` values in the *_FIELDS lists below must match    *
 *  the column / attribute names your Flask + PostgreSQL models use.  *
 * ================================================================== */
 const API_BASE = "";
// If you add  "proxy": "http://127.0.0.1:5000"  to package.json, use:
// const API_BASE = "";

const FLAG = {
  red: "#C8102E",
  redDark: "#A50D26",
  redTint: "#FCF1F3",
  redLine: "#EFD7DC",
  green: "#00843D",
  greenDark: "#00652F",
  greenTint: "#EDF6F0",
  white: "#FFFFFF",
  ink: "#2B2B2B",
  inkSoft: "#5C5C5C",
};

/* ----------------------------- endpoints ------------------------- */

const ENDPOINTS = {
  patients: "/patients",
  doctors: "/doctors",
  consultations: "/consultations",
  metrics: "/health-metrics",
  followups: "/followups",
  diets: "/diet-plans",
  exercises: "/exercise-plans",
};

/* ------------------------------ fields --------------------------- *
 * type: text | email | number | date | select                        *
 * dynamic: "patients" | "doctors"  -> options built from loaded data *
 * ================================================================== */

const PATIENT_FIELDS = [
  {
    name: "first_name",
    label: "First Name",
    type: "text",
    required: true,
    placeholder: "Rahul"
  },
  {
    name: "last_name",
    label: "Last Name",
    type: "text",
    required: true,
    placeholder: "Kumar"
  },
  {
    name: "gender",
    label: "Gender",
    type: "select",
    required: true,
    options: ["Male", "Female", "Other"]
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "text",
    required: true,
    placeholder: "Enter patient phone number"
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
    placeholder: "rahul.kumar.test@example.com"
  }
];

const DOCTOR_FIELDS = [
  { name: "doctor_name", label: "Doctor Name", type: "text", required: true, placeholder: "Dr Ahmed Hassan" },
  { name: "email", label: "Email", type: "email", required: true, placeholder: "ahmed.hassan@healthcare.com" },
  { name: "specialization", label: "Specialization", type: "text", required: true, placeholder: "Cardiology" },
];

const CONSULTATION_FIELDS = [
  { name: "patient_id", label: "Patient", type: "select", required: true, dynamic: "patients", placeholder: "Select patient" },
  { name: "doctor_id", label: "Doctor", type: "select", required: true, dynamic: "doctors", placeholder: "Select doctor" },
  { name: "consultation_date", label: "Consultation Date", type: "date", required: true, default: "today" },
  { name: "diagnosis", label: "Diagnosis", type: "text", required: true, placeholder: "High Blood Pressure" },
  { name: "prescription", label: "Prescription", type: "text", placeholder: "Amlodipine 5mg" },
];

const METRIC_FIELDS = [
  { name: "patient_id", label: "Patient", type: "select", required: true, dynamic: "patients", placeholder: "Select patient" },
  { name: "record_date", label: "Record Date", type: "date", required: true, default: "today" },
  { name: "blood_pressure", label: "Blood Pressure", type: "text", required: true, placeholder: "120/80" },
  { name: "blood_sugar", label: "Blood Sugar", type: "number", placeholder: "95" },
  { name: "heart_rate", label: "Heart Rate", type: "number", placeholder: "72" },
  { name: "weight", label: "Weight (kg)", type: "number", step: "0.1", placeholder: "78.5" },
];
const FOLLOWUP_FIELDS = [
  {
    name: "patient_id",
    label: "Patient",
    type: "select",
    required: true,
    dynamic: "patients",
    placeholder: "Select patient"
  },
  {
    name: "doctor_id",
    label: "Doctor",
    type: "select",
    required: true,
    dynamic: "doctors",
    placeholder: "Select doctor"
  },
  {
    name: "followup_date",
    label: "Follow-up Date",
    type: "date",
    required: true,
    default: "today"
  },
  {
    name: "status",
    label: "Status",
    type: "select",
    required: true,
    options: ["Pending", "Completed", "Cancelled"]
  },
  {
    name: "remarks",
    label: "Remarks",
    type: "text",
    placeholder: "Review health metrics after one month"
  }
];
const DIET_FIELDS = [
  {
    name: "patient_id",
    label: "Patient",
    type: "select",
    required: true,
    dynamic: "patients",
    placeholder: "Select patient"
  },
  {
    name: "diet_type",
    label: "Diet Type",
    type: "text",
    required: true,
    placeholder: "Balanced Diet"
  },
  {
    name: "instructions",
    label: "Diet Instructions",
    type: "text",
    required: true,
    placeholder: "Include vegetables and fruits"
  },
  {
    name: "start_date",
    label: "Start Date",
    type: "date",
    required: true,
    default: "today"
  },
  {
    name: "end_date",
    label: "End Date",
    type: "date",
    required: true
  }
];
const EXERCISE_FIELDS = [
  {
    name: "patient_id",
    label: "Patient",
    type: "select",
    required: true,
    dynamic: "patients",
    placeholder: "Select patient"
  },
  {
    name: "exercise_type",
    label: "Exercise Type",
    type: "text",
    required: true,
    placeholder: "Walking"
  },
  {
    name: "duration_minutes",
    label: "Duration (Minutes)",
    type: "number",
    required: true,
    placeholder: "30"
  },
  {
    name: "frequency",
    label: "Frequency",
    type: "select",
    required: true,
    options: [
      "Daily",
      "3 Days Per Week",
      "5 Days Per Week",
      "Weekly"
    ]
  }
];
const PATIENT_COLUMNS = [
  { key: "patient_id", label: "Patient Id" },
  { key: "first_name", label: "First Name" },
  { key: "last_name", label: "Last Name" },
  { key: "gender", label: "Gender" },
  { key: "email", label: "Email" },
];

const DOCTOR_COLUMNS = [
  { key: "doctor_id", label: "Doctor Id" },
  { key: "doctor_name", label: "Doctor Name" },
  { key: "email", label: "Email" },
  { key: "specialization", label: "Specialization" },
];

/* ------------------------------ helpers -------------------------- */

function toList(data) {
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object") {
    const inner = Object.values(data).find(Array.isArray);
    return inner || [];
  }
  return [];
}

async function getJSON(path, required = false) {
  let response;
  try { 
    response = await fetch(`${API_BASE}${path}`);
  } catch (error) {
    throw new Error(
      required
        ? `Cannot reach the API at ${API_BASE}. Is Flask running? (${error.message})`
        : `${path} unreachable (${error.message})`
    );
  }
  if (!response.ok) throw new Error(`${path} responded with ${response.status}`);
  return toList(await response.json());
}

async function postJSON(path, payload) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new Error(`Cannot reach ${API_BASE}${path} (${error.message})`);
  }

  let body = null;
  try {
    body = await response.json();
  } catch (notJson) {
    body = null;
  }

  if (!response.ok) {
    const detail = body && (body.error || body.message || body.detail);
    throw new Error(
      typeof detail === "string"
        ? detail
        : `The server rejected the new record (${response.status}). Check the API log.`
    );
  }
  return body;
}

function isoToday() {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${mm}-${dd}`;
}

function blankValues(fields) {
  const values = {};
  fields.forEach((field) => {
    values[field.name] = field.default === "today" ? isoToday() : "";
  });
  return values;
}

function buildPayload(fields, values) {
  const payload = {};
  fields.forEach((field) => {
    const raw = values[field.name];
    const text = raw === null || raw === undefined ? "" : String(raw).trim();
    if (!text) return;
    if (field.type === "number" || field.cast === "int") {
      const num = Number(text);
      if (!Number.isNaN(num)) payload[field.name] = num;
      return;
    }
    payload[field.name] = text;
  });
  return payload;
}

function prettyKey(key) {
  return String(key)
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatCell(value) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function deriveColumns(rows) {
  const keys = new Set();
  rows.forEach((row) => Object.keys(row || {}).forEach((key) => keys.add(key)));
  return Array.from(keys)
    .sort()
    .map((key) => ({ key, label: prettyKey(key) }));
}

function rowKey(row, index) {
  return row.patient_id || row.doctor_id || row.consultation_id || row.metric_id || index;
}

/* ----------------------------- live clock ------------------------ */

function LiveClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dateText = now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const timeText = now.toLocaleTimeString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  return (
    <div style={styles.clockBox}>
      <span style={styles.clockDate}>{dateText}</span>
      <span style={styles.clockTime}>{timeText}</span>
    </div>
  );
}

/* ------------------------------ banner --------------------------- */

function Banner({ kind, children }) {
  const isError = kind === "error";
  return (
    <div
      style={{
        ...styles.banner,
        background: isError ? "#FDECEF" : FLAG.greenTint,
        color: isError ? FLAG.redDark : FLAG.greenDark,
        border: `1px solid ${isError ? FLAG.redLine : "#BFE0CC"}`,
      }}
    >
      {children}
    </div>
  );
}

/* ---------------------------- data table ------------------------- */

function DataTable({ rows, columns }) {
  const cols = columns || deriveColumns(rows);

  if (!rows.length) {
    return <p style={styles.empty}>No records yet. Use “Add new” to insert the first one.</p>;
  }

  return (
    <table style={styles.table}>
      <thead>
        <tr style={{ background: FLAG.red, color: FLAG.white }}>
          {cols.map((col) => (
            <th key={col.key} style={thStyle}>
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={rowKey(row, index)} style={{ background: index % 2 ? FLAG.redTint : FLAG.white }}>
            {cols.map((col) => (
              <td key={col.key} style={tdStyle}>
                {formatCell(row[col.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ---------------------------- entry form ------------------------- */

function FieldRow({ field, value, options, onChange }) {
  const id = `field-${field.name}`;
  const commonStyle = field.name === "diagnosis" || field.name === "prescription" ? styles.inputWide : styles.input;

  let control;
  if (field.type === "select") {
    const list = options || (field.options || []).map((option) => ({ value: option, label: option }));
    control = (
      <select id={id} style={commonStyle} value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{field.placeholder || `Select ${field.label}`}</option>
        {list.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  } else {
    control = (
      <input
        id={id}
        type={field.type}
        step={field.step}
        placeholder={field.placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        style={commonStyle}
      />
    );
  }

  return (
    <label htmlFor={id} style={styles.field}>
      <span style={styles.fieldLabel}>
        {field.label}
        {field.required ? " *" : ""}
      </span>
      {control}
    </label>
  );
}

function EntryForm({ title, fields, path, dynamicOptions, onCreated, onCancel }) {
  const [values, setValues] = useState(() => blankValues(fields));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  function setValue(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
    setError("");
    setSaved("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const missing = fields.filter((field) => field.required && !String(values[field.name] ?? "").trim());
    if (missing.length) {
      setError(`Please fill in: ${missing.map((field) => field.label).join(", ")}.`);
      return;
    }

    const badEmail = fields.find(
      (field) => field.type === "email" && values[field.name] && !/^\S+@\S+\.\S+$/.test(values[field.name])
    );
    if (badEmail) {
      setError(`“${values[badEmail.name]}” is not a valid email address.`);
      return;
    }

    setBusy(true);
    setError("");
    try {
      const created = await postJSON(path, buildPayload(fields, values));
      setSaved(`${title} saved. The table below has been refreshed.`);
      setValues(blankValues(fields));
      if (onCreated) await onCreated(created);
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.formHead}>
        <span style={styles.formTitle}>New {title}</span>
        <button type="button" onClick={onCancel} style={styles.linkButton}>
          Close
        </button>
      </div>

      <div style={styles.grid}>
        {fields.map((field) => (
          <FieldRow
            key={field.name}
            field={field}
            value={values[field.name]}
            options={field.dynamic ? dynamicOptions[field.dynamic] : undefined}
            onChange={(value) => setValue(field.name, value)}
          />
        ))}
      </div>

      {error && <Banner kind="error">{error}</Banner>}
      {saved && <Banner kind="ok">{saved}</Banner>}

      <div style={styles.formActions}>
        <button type="submit" disabled={busy} style={styles.saveButton}>
          {busy ? "Saving…" : `Save ${title}`}
        </button>
        <span style={styles.formHint}>POST {API_BASE}
          {path}</span>
      </div>
    </form>
  );
}

/* ------------------------------ panel ---------------------------- */

function Panel({ title, rows, columns, entityKey, openForm, onToggleForm, onCreated, dynamicOptions, countLabel }) {
  const isOpen = openForm === entityKey;

  return (
    <section style={{ marginTop: "34px" }}>
      <div style={styles.sectionHead}>
        <h2 style={styles.sectionTitle}>{title}</h2>
        <button
          type="button"
          onClick={() => onToggleForm(isOpen ? null : entityKey)}
          style={styles.addButton}
        >
          {isOpen ? "Hide form" : `+ Add new`}
        </button>
      </div>

      {isOpen && (
        <EntryForm
          title={countLabel}
          fields={
  entityKey === "patients"
    ? PATIENT_FIELDS
    : entityKey === "doctors"
    ? DOCTOR_FIELDS
    : entityKey === "consultations"
    ? CONSULTATION_FIELDS
    : entityKey === "metrics"
    ? METRIC_FIELDS
    : entityKey === "followups"
    ? FOLLOWUP_FIELDS  
    : entityKey === "diets"
    ? DIET_FIELDS
    : entityKey === "exercises"
    ? EXERCISE_FIELDS
    : []
}
          path={ENDPOINTS[entityKey]}
          dynamicOptions={dynamicOptions}
          onCreated={onCreated}
          onCancel={() => onToggleForm(null)}
        />
      )}

      <DataTable rows={rows} columns={columns} />

      <div style={styles.totalBand}>
        Total {countLabel}
        {": "}
        {rows.length}
      </div>
    </section>
  );
}

/* ------------------------------- app ----------------------------- */

function App() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [consultations, setConsultations] = useState([]);
  const [metrics, setMetrics] = useState([]);

  const [followups, setFollowups] = useState([]);
  const [diets, setDiets] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openForm, setOpenForm] = useState(null);
  const [refreshedAt, setRefreshedAt] = useState(null);
  
  const loadAll = useCallback(async () => {
  setLoading(true);
  setError("");

  try {
    const [
      patientData,
      doctorData,
      consultationData,
      metricsData,
      followupData,
      dietData,
      exerciseData
    ] = await Promise.all([
      getJSON(ENDPOINTS.patients),
      getJSON(ENDPOINTS.doctors),
      getJSON(ENDPOINTS.consultations),
      getJSON(ENDPOINTS.metrics),
      getJSON(ENDPOINTS.followups),
      getJSON(ENDPOINTS.diets),
      getJSON(ENDPOINTS.exercises)
    ]);

    setPatients(patientData);
    setDoctors(doctorData);
    setConsultations(consultationData);
    setMetrics(metricsData);
    setFollowups(followupData);
    setDiets(dietData);
    setExercises(exerciseData);
    setRefreshedAt(new Date()); 

  } catch (err) {
    console.error("Dashboard loading error:", err);
    setError(err.message || "Unable to load dashboard data.");

  } finally {
    setLoading(false);
  }
}, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const dynamicOptions = {
    patients: patients.map((patient) => {
      const id = patient.patient_id ?? patient.id;
      const name = `${patient.first_name ?? ""} ${patient.last_name ?? ""}`.trim();
      return { value: id, label: name ? `${name} (ID ${id})` : `Patient ${id}` };
    }),
    doctors: doctors.map((doctor) => {
      const id = doctor.doctor_id ?? doctor.id;
      const name = doctor.doctor_name || doctor.name || "";
      const spec = doctor.specialization ? ` — ${doctor.specialization}` : "";
      return { value: id, label: name ? `${name}${spec} (ID ${id})` : `Doctor ${id}` };
    }),
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <header style={styles.header}>
          <h1 style={styles.title}>🏥 SHAM&apos;s Healthcare Patient Monitoring System</h1>
          <div style={styles.headerRight}>
            <LiveClock />
            <button type="button" onClick={loadAll} style={styles.refreshButton}>
              Refresh data
            </button>
          </div>
        </header>
        <div style={styles.flagStripe} />

        <p style={styles.intro}>
          Every section can take new records: choose <strong>Add new</strong>, complete the marked fields and the
          entry is posted to the PostgreSQL database behind the Flask API. The table and its total update straight
          after a save.
        </p>

        {error && <Banner kind="error">{error}</Banner>}
        {loading && <p style={styles.empty}>Loading data from {API_BASE}…</p>}

        {!loading && (
          <>
            <Panel
              title="Patient Dashboard"
              rows={patients}
              columns={PATIENT_COLUMNS}
              entityKey="patients"
              countLabel="Patients"
              openForm={openForm}
              onToggleForm={setOpenForm}
              onCreated={loadAll}
              dynamicOptions={dynamicOptions}
            />

            <Panel
              title="Doctors"
              rows={doctors}
              columns={DOCTOR_COLUMNS}
              entityKey="doctors"
              countLabel="Doctors"
              openForm={openForm}
              onToggleForm={setOpenForm}
              onCreated={loadAll}
              dynamicOptions={dynamicOptions}
            />

            <Panel
              title="Consultations"
              rows={consultations}
              columns={null}
              entityKey="consultations"
              countLabel="Consultations"
              openForm={openForm}
              onToggleForm={setOpenForm}
              onCreated={loadAll}
              dynamicOptions={dynamicOptions}
            />

            <Panel
              title="Health Metrics"
              rows={metrics}
              columns={null}
              entityKey="metrics"
              countLabel="Health Metrics"
              openForm={openForm}
              onToggleForm={setOpenForm}
              onCreated={loadAll}
              dynamicOptions={dynamicOptions}
            />
            <Panel
  title="Follow-up Appointments"
  rows={followups}
  columns={[
    { key: "patient", label: "Patient" },
    { key: "doctor", label: "Doctor" },
    { key: "followup_date", label: "Follow-up Date" },  
    { key: "status", label: "Status" },
    { key: "remarks", label: "Remarks" }
  ]}
  entityKey="followups"
  countLabel="Follow-ups"
  openForm={openForm}
  onToggleForm={setOpenForm}
  onCreated={loadAll}
  dynamicOptions={dynamicOptions}
/>
<Panel
  title="Diet Plan Management"
  rows={diets}
  columns={[
    { key: "patient", label: "Patient" },
    { key: "diet_type", label: "Diet Type" },
    { key: "instructions", label: "Diet Instructions" },
    { key: "start_date", label: "Start Date" },
    { key: "end_date", label: "End Date" }
  ]}
  entityKey="diets"
  countLabel="Diet Plans"
  openForm={openForm}
  onToggleForm={setOpenForm}
  onCreated={loadAll}
  dynamicOptions={dynamicOptions}
/>

<Panel
  title="Exercise Plan Management"
  rows={exercises}
  columns={[
    { key: "patient", label: "Patient" },
    { key: "exercise_type", label: "Exercise Type" },
    { key: "duration_minutes", label: "Duration (Minutes)" },
    { key: "frequency", label: "Frequency" }
  ]}
  entityKey="exercises"
  countLabel="Exercise Plans"
  openForm={openForm}
  onToggleForm={setOpenForm}
  onCreated={loadAll}
  dynamicOptions={dynamicOptions}
/>
            <p style={styles.footerNote}>
              {refreshedAt
                ? `Data last loaded at ${refreshedAt.toLocaleTimeString("en-GB")}.`
                : "No data loaded yet."}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

/* ------------------------------ styles --------------------------- */

const styles = {
  page: {
    minHeight: "100vh",
    background: `linear-gradient(to bottom, ${FLAG.white} 0%, ${FLAG.white} 70%, ${FLAG.greenTint} 100%)`,
    padding: "30px",
    fontFamily: "Segoe UI, Arial, sans-serif",
    color: FLAG.ink,
  },
  card: {
    backgroundColor: FLAG.white,
    borderRadius: "15px",
    boxShadow: "0px 4px 14px rgba(0,0,0,0.15)",
    overflow: "hidden",
    border: `1px solid ${FLAG.redLine}`,
  },
  header: {
    background: FLAG.red,
    padding: "20px 28px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",
  },
  title: {
    margin: 0,
    color: FLAG.white,
    fontSize: "26px",
    fontWeight: 700,
  },
  headerRight: {
    marginLeft: "auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "8px",
  },
  clockBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    backgroundColor: FLAG.white,
    borderRadius: "10px",
    padding: "8px 14px",
    minWidth: "200px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.18)",
  },
  clockDate: {
    color: FLAG.ink,
    fontSize: "14px",
    fontWeight: 600,
  },
  clockTime: {
    color: FLAG.red,
    fontSize: "18px",
    fontWeight: 700,
    fontVariantNumeric: "tabular-nums",
  },
  refreshButton: {
    background: "transparent",
    border: `1px solid ${FLAG.white}`,
    color: FLAG.white,
    borderRadius: "20px",
    padding: "4px 14px",
    fontSize: "12px",
    cursor: "pointer",
  },
  flagStripe: {
    height: "6px",
    display: "flex",
  },
  intro: {
    padding: "22px 28px 0 28px",
    margin: 0,
    fontSize: "14px",
    color: FLAG.inkSoft,
  },
  banner: {
    margin: "18px 28px 0 28px",
    padding: "12px 16px",
    borderRadius: "8px",
    fontSize: "14px",
  },
  sectionHead: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
    marginBottom: "12px",
    flexWrap: "wrap",
  },
  sectionTitle: {
    margin: 0,
    color: FLAG.green,
    fontSize: "20px",
    paddingLeft: "12px",
    borderLeft: `5px solid ${FLAG.green}`,
  },
  addButton: {
    backgroundColor: FLAG.green,
    color: FLAG.white,
    border: "none",
    borderRadius: "20px",
    padding: "8px 18px",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
  },
  form: {
    border: `1px solid ${FLAG.redLine}`,
    borderLeft: `5px solid ${FLAG.red}`,
    borderRadius: "10px",
    backgroundColor: "#FFFCFC",
    padding: "18px",
    marginBottom: "16px",
  },
  formHead: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "14px",
  },
  formTitle: {
    color: FLAG.red,
    fontWeight: 700,
    fontSize: "15px",
  },
  linkButton: {
    background: "transparent",
    border: "none",
    color: FLAG.inkSoft,
    fontSize: "13px",
    cursor: "pointer",
    textDecoration: "underline",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
    gap: "14px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  fieldLabel: {
    fontSize: "12px",
    fontWeight: 600,
    color: FLAG.inkSoft,
    textTransform: "uppercase",
    letterSpacing: "0.4px",
  },
  input: {
    padding: "9px 11px",
    border: `1px solid #CFCFCF`,
    borderRadius: "6px",
    fontSize: "14px",
    color: FLAG.ink,
    backgroundColor: FLAG.white,
    width: "100%",
    boxSizing: "border-box",
  },
  inputWide: {
    padding: "9px 11px",
    border: `1px solid #CFCFCF`,
    borderRadius: "6px",
    fontSize: "14px",
    color: FLAG.ink,
    backgroundColor: FLAG.white,
    width: "100%",
    boxSizing: "border-box",
  },
  formActions: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginTop: "16px",
    flexWrap: "wrap",
  },
  saveButton: {
    backgroundColor: FLAG.red,
    color: FLAG.white,
    border: "none",
    borderRadius: "6px",
    padding: "10px 22px",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
  },
  formHint: {
    fontSize: "12px",
    color: FLAG.inkSoft,
    wordBreak: "break-all",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: FLAG.white,
    fontSize: "14px",
  },
  totalBand: {
    display: "inline-block",
    marginTop: "14px",
    backgroundColor: FLAG.green,
    color: FLAG.white,
    fontWeight: 700,
    fontSize: "14px",
    padding: "7px 18px",
    borderRadius: "6px",
  },
  empty: {
    color: FLAG.inkSoft,
    fontSize: "14px",
    padding: "12px 0",
  },
  footerNote: {
    marginTop: "30px",
    marginBottom: "22px",
    padding: "0 28px",
    fontSize: "12px",
    color: FLAG.inkSoft,
  },
};

// flagStripe is filled at runtime with the three flag bands
styles.flagStripe.background = `linear-gradient(90deg, ${FLAG.red} 0% 25%, ${FLAG.white} 25% 50%, ${FLAG.red} 50% 75%, ${FLAG.green} 75% 100%)`;
styles.flagStripe.borderTop = `1px solid ${FLAG.redLine}`;
styles.flagStripe.borderBottom = `1px solid ${FLAG.redLine}`;

const thStyle = {
  padding: "12px",
  border: `1px solid ${FLAG.redLine}`,
  textAlign: "left",
  fontSize: "13px",
  letterSpacing: "0.3px",
};

const tdStyle = {
  padding: "12px",
  border: `1px solid ${FLAG.redLine}`,
  textAlign: "center",
};

export default App;
