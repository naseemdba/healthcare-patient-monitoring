from datetime import date

from flask import Blueprint, jsonify, request
from sqlalchemy.exc import IntegrityError

from database import db
from models.diet_plan import DietPlan
from models.patient import Patient


diet_plan_bp = Blueprint("diet_plan_bp", __name__)


# ==========================================
# GET /diet-plans
# Retrieve all diet plans
# ==========================================

@diet_plan_bp.route("/diet-plans", methods=["GET"])
def get_diet_plans():

    plans = DietPlan.query.order_by(
        DietPlan.diet_plan_id
    ).all()

    result = []

    for plan in plans:

        patient = db.session.get(
            Patient, plan.patient_id
        )

        result.append({
            "diet_plan_id": plan.diet_plan_id,
            "patient": (
                f"{patient.first_name} {patient.last_name}"
                if patient else "Unknown Patient"
            ),
            "diet_type": plan.diet_type,
            "instructions": plan.instructions,
            "start_date": (
                plan.start_date.isoformat()
                if plan.start_date else None
            ),
            "end_date": (
                plan.end_date.isoformat()
                if plan.end_date else None
            )
        })

    return jsonify(result), 200


# ==========================================
# POST /diet-plans
# Create a diet plan
# ==========================================

@diet_plan_bp.route("/diet-plans", methods=["POST"])
def create_diet_plan():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "A JSON object is required"
        }), 400

    required_fields = [
        "patient_id",
        "diet_type",
        "instructions",
        "start_date",
        "end_date"
    ]

    for field in required_fields:
        if data.get(field) is None or str(data[field]).strip() == "":
            return jsonify({
                "error": f"{field} is required"
            }), 400

    try:
        patient_id = int(data["patient_id"])

        if patient_id <= 0:
            raise ValueError("Invalid patient ID")

        start_date = date.fromisoformat(data["start_date"])
        end_date = date.fromisoformat(data["end_date"])

    except (ValueError, TypeError):
        return jsonify({
            "error": "Invalid patient ID or date format"
        }), 400

    if end_date < start_date:
        return jsonify({
            "error": "End date cannot be before start date"
        }), 400

    patient = db.session.get(Patient, patient_id)

    if patient is None:
        return jsonify({
            "error": "Patient does not exist"
        }), 404

    try:
        diet_plan = DietPlan(
            patient_id=patient_id,
            diet_type=data["diet_type"],
            instructions=data["instructions"],
            start_date=start_date,
            end_date=end_date
        )

        db.session.add(diet_plan)
        db.session.commit()

        return jsonify({
            "message": "Diet plan created successfully",
            "diet_plan_id": diet_plan.diet_plan_id,
            "patient_id": patient_id
        }), 201

    except IntegrityError:
        db.session.rollback()

        return jsonify({
            "error": "Diet plan violates a database constraint"
        }), 409

    except Exception:
        db.session.rollback()

        return jsonify({
            "error": "Unable to create diet plan"
        }), 500
