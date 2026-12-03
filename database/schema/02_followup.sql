CREATE TABLE followup
(
    followup_id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL,
    doctor_id INTEGER NOT NULL,
    followup_date DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'Pending',
    remarks TEXT,

    CONSTRAINT fk_followup_patient
        FOREIGN KEY (patient_id)
        REFERENCES patient(patient_id),

    CONSTRAINT fk_followup_doctor
        FOREIGN KEY (doctor_id)
        REFERENCES doctor(doctor_id)
);
