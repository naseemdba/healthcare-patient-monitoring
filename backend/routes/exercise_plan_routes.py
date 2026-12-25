from flask import Blueprint, jsonify, request
from sqlalchemy.exc import IntegrityError

from database import db
from models.exercise_plan import ExercisePlan
from models.patient import Patient


exercise_plan_bp = Blueprint("exercise_plan_bp", __name__)


# ==========================================
# GET /exercise-plans
# Retrieve all exercise plans
# ==========================================

@exercise_plan_bp.route("/exercise-plans", methods=["GET"])
def get_exercise_plans():

    plans = ExercisePlan.query.order_by(
        ExercisePlan.exercise_plan_id
    ).all()

    result = []

    for plan in plans:

        patient = db.session.get(
            Patient, plan.patient_id
        )

        result.append({
            "exercise_plan_id": plan.exercise_plan_id,
            "patient": (
                f"{patient.first_name} {patient.last_name}"
                if patient else "Unknown Patient"
            ),
            "exercise_type": plan.exercise_type,
            "duration_minutes": plan.duration_minutes,
            "frequency": plan.frequency
        })

    return jsonify(result), 200


# ==========================================
# POST /exercise-plans
# Create an exercise plan
# ==========================================

@exercise_plan_bp.route("/exercise-plans", methods=["POST"])
def create_exercise_plan():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "A JSON object is required"
        }), 400

    required_fields = [
        "patient_id",
        "exercise_type",
        "duration_minutes",
        "frequency"
    ]

    for field in required_fields:
        if data.get(field) is None or str(data[field]).strip() == "":
            return jsonify({
                "error": f"{field} is required"
            }), 400

    try:
        patient_id = int(data["patient_id"])
        duration_minutes = int(data["duration_minutes"])

        if patient_id <= 0 or duration_minutes <= 0:
            raise ValueError("Invalid values")

    except (ValueError, TypeError):
        return jsonify({
            "error": "Patient ID and duration must be positive integers"
        }), 400

    patient = db.session.get(Patient, patient_id)

    if patient is None:
        return jsonify({
            "error": "Patient does not exist"
        }), 404

    try:
        exercise_plan = ExercisePlan(
            patient_id=patient_id,
            exercise_type=data["exercise_type"],
            duration_minutes=duration_minutes,
            frequency=data["frequency"]
        )

        db.session.add(exercise_plan)
        db.session.commit()

        return jsonify({
            "message": "Exercise plan created successfully",
            "exercise_plan_id": exercise_plan.exercise_plan_id,
            "patient_id": patient_id
        }), 201

    except IntegrityError:
        db.session.rollback()

        return jsonify({
            "error": "Exercise plan violates a database constraint"
        }), 409

    except Exception:
        db.session.rollback()

        return jsonify({
            "error": "Unable to create exercise plan"
        }), 500
    