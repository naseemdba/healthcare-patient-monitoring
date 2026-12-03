from flask import Flask
from config import Config
from database import db

app = Flask(__name__)
app.config.from_object(Config)
from routes.consultation_routes import consultation_bp
from routes.doctor_routes import doctor_bp
from routes.patient_routes import patient_bp
db.init_app(app)
app.register_blueprint(consultation_bp)
app.register_blueprint(doctor_bp)
app.register_blueprint(patient_bp)
@app.route("/")
def home():
    return {
        "application": "Healthcare Patient Monitoring System",
        "status": "Running"
    }

@app.route("/db-test")
def db_test():
    try:
        with app.app_context():
            db.session.execute(db.text("SELECT 1"))
        return {"database": "Connected"}
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    app.run(debug=True)
    