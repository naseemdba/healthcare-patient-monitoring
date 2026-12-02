CREATE TABLE consultation
(
    consultation_id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL,
    doctor_id INTEGER NOT NULL,
    consultation_date DATE NOT NULL,
    diagnosis TEXT,
    prescription TEXT,
    notes TEXT,

    CONSTRAINT fk_consultation_patient
        FOREIGN KEY (patient_id)
        REFERENCES patient(patient_id),

    CONSTRAINT fk_consultation_doctor
        FOREIGN KEY (doctor_id)
        REFERENCES doctor(doctor_id)
);
