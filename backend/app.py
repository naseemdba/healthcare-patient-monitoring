from flask import Flask
from config import Config
from database import db
from flask import Flask
from flask_cors import CORS
 
app = Flask(__name__)
CORS(app) 
app.config.from_object(Config)
from routes.patient_routes import patient_bp
from routes.doctor_routes import doctor_bp
from routes.consultation_routes import consultation_bp
from routes.health_metrics_routes import health_metrics_bp
from routes.followup_routes import followup_bp
from routes.diet_plan_routes import diet_plan_bp
from routes.exercise_plan_routes import exercise_plan_bp
db.init_app(app)
app.register_blueprint(patient_bp)
app.register_blueprint(doctor_bp)
app.register_blueprint(consultation_bp) 
app.register_blueprint(health_metrics_bp)
app.register_blueprint(followup_bp)
app.register_blueprint(diet_plan_bp)
app.register_blueprint(exercise_plan_bp)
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
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )




    