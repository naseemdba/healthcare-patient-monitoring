CREATE TABLE exercise_plan
(
    exercise_plan_id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL,
    exercise_type VARCHAR(100),
    duration_minutes INTEGER,
    frequency VARCHAR(50),

    CONSTRAINT fk_exercise_patient
        FOREIGN KEY (patient_id)
        REFERENCES patient(patient_id)
);

