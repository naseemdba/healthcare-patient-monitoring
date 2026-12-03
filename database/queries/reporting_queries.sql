SELECT * FROM health_metrics;
SELECT COUNT(*) FROM health_metrics;
SELECT * FROM followup;
SELECT * FROM diet_plan;
SELECT * FROM exercise_plan;
SELECT
    patient_id,
    weight,
    blood_pressure,
    blood_sugar
FROM health_metrics
WHERE blood_sugar > 150;
SELECT patient_id, weight, blood_sugar
FROM health_metrics
WHERE blood_sugar > 150;