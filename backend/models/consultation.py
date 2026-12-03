from database import db

class Consultation(db.Model):
    __tablename__ = "consultation"

    consultation_id = db.Column(db.Integer, primary_key=True)
    patient_id = db.Column(db.Integer)
    doctor_id = db.Column(db.Integer)
    consultation_date = db.Column(db.Date)
    diagnosis = db.Column(db.Text)
    prescription = db.Column(db.Text)
    notes = db.Column(db.Text)
    