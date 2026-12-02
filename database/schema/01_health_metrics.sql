CREATE TABLE health_metrics
(
    metric_id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL,
    weight NUMERIC(5,2),
    blood_pressure VARCHAR(20),
    blood_sugar NUMERIC(5,2),
    heart_rate INTEGER,
    record_date DATE NOT NULL,

    CONSTRAINT fk_health_patient
        FOREIGN KEY (patient_id)
        REFERENCES patient(patient_id)
);
