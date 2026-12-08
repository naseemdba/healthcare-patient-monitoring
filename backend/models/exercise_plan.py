from database import db

class ExercisePlan(db.Model):
    __tablename__ = "exercise_plan"

    exercise_plan_id = db.Column(
        db.Integer,
        primary_key=True
    )

    patient_id = db.Column(db.Integer)

    exercise_type = db.Column(db.String(100))

    duration_minutes = db.Column(db.Integer)

    frequency = db.Column(db.String(50))