INSERT INTO patient
(
 first_name,
 last_name,
 gender,
 date_of_birth,
 phone,
 email,
 address
)
VALUES
(
 'John',
 'Smith',
 'Male',
 '1985-05-15',
 '9876543210',
 'john.smith@test.com',
 'Muscat, Oman'
);

INSERT INTO patient
(first_name,last_name,gender,date_of_birth,phone,email,address)
VALUES
('Sara','Ahmed','Female','1990-08-20',
'9876543211',
'sara.ahmed@test.com',
'Muscat, Oman');

INSERT INTO patient
(first_name,last_name,gender,date_of_birth,phone,email,address)
VALUES
('Michael','Johnson','Male','1978-11-12',
'9876543212',
'michael@test.com',
'Nizwa, Oman');

INSERT INTO doctor
(
 doctor_name,
 specialization,
 email,
 phone
)
VALUES
(
 'Dr Ahmed Hassan',
 'Cardiology',
 'ahmed.hassan@healthcare.com',
 '9123456781'
);
INSERT INTO doctor
(
 doctor_name,
 specialization,
 email,
 phone
)
VALUES
(
 'Dr Sarah Khan',
 'General Medicine',
 'sarah.khan@healthcare.com',
 '9123456782'
);

INSERT INTO consultation
(
    patient_id,
    doctor_id,
    consultation_date,
    diagnosis,
    prescription,
    notes
)
VALUES
(
    1,
    1,
    CURRENT_DATE,
    'High Blood Pressure',
    'Amlodipine 5mg',
    'Reduce salt intake and exercise daily'
);


INSERT INTO consultation
(
    patient_id,
    doctor_id,
    consultation_date,
    diagnosis,
    prescription,
    notes
)
VALUES
(
    2,
    2,
    CURRENT_DATE,
    'Type 2 Diabetes',
    'Metformin 500mg',
    'Monitor blood sugar levels'
);



INSERT INTO health_metrics
(
 patient_id,
 weight,
 blood_pressure,
 blood_sugar,
 heart_rate,
 record_date
)
VALUES
(
 1,
 85.5,
 '140/90',
 120,
 78,
 CURRENT_DATE
);

INSERT INTO health_metrics
(
 patient_id,
 weight,
 blood_pressure,
 blood_sugar,
 heart_rate,
 record_date
)
VALUES
(
 2,
 68.0,
 '130/85',
 180,
 75,
 CURRENT_DATE
);

INSERT INTO health_metrics
(
 patient_id,
 weight,
 blood_pressure,
 blood_sugar,
 heart_rate,
 record_date
)
VALUES
(
 3,
 92.5,
 '135/88',
 105,
 80,
 CURRENT_DATE
);


INSERT INTO followup
(
 patient_id,
 doctor_id,
 followup_date,
 remarks
)
VALUES
(
 1,
 1,
 CURRENT_DATE + INTERVAL '30 days',
 'Check blood pressure improvement'
);
INSERT INTO followup
(
 patient_id,
 doctor_id,
 followup_date,
 remarks
)
VALUES
(
 2,
 2,
 CURRENT_DATE + INTERVAL '60 days',
 'Review blood sugar levels'
);

INSERT INTO diet_plan
(
 patient_id,
 diet_type,
 instructions,
 start_date,
 end_date
)
VALUES
(
 2,
 'Diabetes Diet',
 'Avoid sugar, increase vegetables, monitor carbs',
 CURRENT_DATE,
 CURRENT_DATE + 90
);

INSERT INTO exercise_plan
(
 patient_id,
 exercise_type,
 duration_minutes,
 frequency
)
VALUES
(
 1,
 'Walking',
 30,
 'Daily'
);

INSERT INTO exercise_plan
(
 patient_id,
 exercise_type,
 duration_minutes,
 frequency
)
VALUES
(
 2,
 'Yoga',
 45,
 '5 Days Per Week'
);
