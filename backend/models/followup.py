from database import db

class Followup(db.Model):
    __tablename__ = "followup"

    followup_id = db.Column(
        db.Integer,
        primary_key=True
    )

    patient_id = db.Column(db.Integer)

    doctor_id = db.Column(db.Integer)

    followup_date = db.Column(db.Date)

    status = db.Column(db.String(20))

    remarks = db.Column(db.Text)