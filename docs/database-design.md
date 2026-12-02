
Database Design

1.Tables
2.patient
3.doctor
4.consultation
5.health_metrics
6.followup

==========================================================================
1.Patient Table:
Column	        Data Type
patient_id	    Integer
first_name	    String
last_name	    String
gender	        String
date_of_birth	Date
phone	        String
email	        String
address	        String
created_date	Timestamp

Business Rule:
Patient email should be unique.
Patient phone should be unique.

2.Define Doctor Table:
Column	        Data Type
doctor_id	    Integer
doctor_name	    String
specialization	String
email	        String
phone	        String

3.Define Consultation Table:
Column	            Data Type
consultation_id	    Integer
patient_id	        FK
doctor_id	        FK
consultation_date	Date
diagnosis	        Text
prescription	    Text
notes	            Text

4.Define Health Metrics Table:
Column	         Data Type
metric_id	     Integer
patient_id	     FK
weight	         Numeric
blood_pressure	 String
blood_sugar	     Numeric
heart_rate	     Integer
record_date	     Date

5.Define Followup Table:
Column	         Data Type
followup_id	     Integer
patient_id	     FK
doctor_id	     FK
followup_date	 Date
status	         String
remarks	         Text
============================================================================

diet_plan:
diet_plan_id
patient_id
diet_type
instructions
start_date
end_date

Examples:
Diabetes Diet
Low Sodium Diet
Weight Loss Diet

exercise_plan:
exercise_plan_id
patient_id
exercise_type
duration_minutes
frequency

Examples:
Walking
Running
Yoga
Cycling