BEGIN;

-- 1. PATIENTS  (parent, no dependencies) -- includes the record that failed in the browser
INSERT INTO patients (first_name, last_name, gender, email)
SELECT 'Scott', 'Stegman', 'Male', 'scott.stegman@test.com'
WHERE NOT EXISTS (SELECT 1 FROM patients WHERE email = 'scott.stegman@test.com');

-- 2. DOCTORS  (parent, independent of patients)
INSERT INTO doctors (doctor_name, email, specialization)
SELECT 'Dr Rashid Al Balushi', 'rashid.balushi@healthcare.com', 'Endocrinology'
WHERE NOT EXISTS (SELECT 1 FROM doctors WHERE email = 'rashid.balushi@healthcare.com');

-- 3. CONSULTATIONS  (child of patients AND doctors)
INSERT INTO consultations (patient_id, doctor_id, consultation_date, diagnosis, prescription)
SELECT p.patient_id, d.doctor_id, DATE '2026-12-08', 'Elevated Cholesterol', 'Atorvastatin 20mg'
FROM patients p CROSS JOIN doctors d
WHERE p.email = 'scott.stegman@test.com'
  AND d.email = 'ahmed.hassan@healthcare.com'
  AND NOT EXISTS (SELECT 1 FROM consultations c
                  WHERE c.patient_id = p.patient_id AND c.diagnosis = 'Elevated Cholesterol');

-- 4. HEALTH METRICS  (child of patients; blood_pressure stays text so '120/80' survives)
INSERT INTO health_metrics (patient_id, record_date, blood_pressure, blood_sugar, heart_rate, weight)
SELECT p.patient_id, DATE '2026-12-08', '128/82', 110, 74, 84.0
FROM patients p
WHERE p.email = 'scott.stegman@test.com'
  AND NOT EXISTS (SELECT 1 FROM health_metrics m
                  WHERE m.patient_id = p.patient_id AND m.record_date = DATE '2026-12-08');

-- 5. RE-SYNC ID SEQUENCES -- matters only if you ever insert explicit ids.
--    Without this, the next insert through the Flask API can collide with a
--    manual id and fail on a duplicate primary key.
SELECT setval(pg_get_serial_sequence('patients','patient_id'),
              (SELECT COALESCE(MAX(patient_id),1) FROM patients))
WHERE pg_get_serial_sequence('patients','patient_id') IS NOT NULL;

COMMIT;