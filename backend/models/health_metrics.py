from database import db

class HealthMetrics(db.Model):
    __tablename__ = "health_metrics"

    metric_id = db.Column(db.Integer, primary_key=True)
    patient_id = db.Column(db.Integer)
    weight = db.Column(db.Numeric)
    blood_pressure = db.Column(db.String(20))
    blood_sugar = db.Column(db.Numeric)
    heart_rate = db.Column(db.Integer)
    record_date = db.Column(db.Date)