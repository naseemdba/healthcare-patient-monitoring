from database import db

class DietPlan(db.Model):
    __tablename__ = "diet_plan"

    diet_plan_id = db.Column(
        db.Integer,
        primary_key=True
    )

    patient_id = db.Column(db.Integer)

    diet_type = db.Column(db.String(100))

    instructions = db.Column(db.Text)

    start_date = db.Column(db.Date)

    end_date = db.Column(db.Date)