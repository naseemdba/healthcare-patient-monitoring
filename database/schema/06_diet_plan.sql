
CREATE TABLE diet_plan
(
    diet_plan_id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL,
    diet_type VARCHAR(100),
    instructions TEXT,
    start_date DATE,
    end_date DATE,

    CONSTRAINT fk_diet_patient
        FOREIGN KEY (patient_id)
        REFERENCES patient(patient_id)
);
