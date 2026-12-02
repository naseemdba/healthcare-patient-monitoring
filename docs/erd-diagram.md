
ER Diagram:
+------------+
|  PATIENT   |
+------------+
| patient_id |
| first_name |
| last_name  |
| gender     |
| dob        |
| phone      |
| email      |
+------------+
      |
      | 1
      |
      | M
+------------------+
| CONSULTATION     |
+------------------+
| consultation_id  |
| patient_id (FK)  |
| doctor_id (FK)   |
| diagnosis        |
| prescription     |
+------------------+
      ^
      |
      |
      | M
      |
      | 1
+------------+
|  DOCTOR    |
+------------+
| doctor_id  |
| doctor_name|
| specialty  |
+------------+


+------------+
| PATIENT    |
+------------+
      |
      | 1
      |
      | M
+------------------+
| HEALTH_METRICS   |
+------------------+
| metric_id        |
| patient_id (FK)  |
| weight           |
| blood_pressure   |
| blood_sugar      |
+------------------+


+------------+
| PATIENT    |
+------------+
      |
      | 1
      |
      | M
+------------------+
| FOLLOWUP         |
+------------------+
| followup_id      |
| patient_id (FK)  |
| doctor_id (FK)   |
| followup_date    |
+------------------+
