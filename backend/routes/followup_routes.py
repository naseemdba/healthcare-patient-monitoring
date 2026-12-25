from datetime import date

from flask import Blueprint, jsonify, request
from sqlalchemy.exc import IntegrityError

from database import db
from models.followup import Followup
from models.patient import Patient
from models.doctor import Doctor


followup_bp = Blueprint("followup_bp", __name__)


# ==========================================
# GET /followups
# Retrieve all follow-up appointments
# ==========================================

@followup_bp.route("/followups", methods=["GET"])
def get_followups():

    followups = Followup.query.order_by(
        Followup.followup_id
    ).all()

    result = []

    for followup in followups:

        patient = db.session.get(
            Patient, followup.patient_id
        )

        doctor = db.session.get(
            Doctor, followup.doctor_id
        )

        result.append({
            "followup_id": followup.followup_id,
            "patient": (
                f"{patient.first_name} {patient.last_name}"
                if patient else "Unknown Patient"
            ),
            "doctor": (
                doctor.doctor_name
                if doctor else "Unknown Doctor"
            ),
            "followup_date": (
                followup.followup_date.isoformat()
                if followup.followup_date else None
            ),
            "status": followup.status,
            "remarks": followup.remarks
        })

    return jsonify(result), 200


# ==========================================
# POST /followups
# Schedule a follow-up appointment
# ==========================================

@followup_bp.route("/followups", methods=["POST"])
def create_followup():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "A JSON object is required"
        }), 400

    required_fields = [
        "patient_id",
        "doctor_id",
        "followup_date"
    ]

    for field in required_fields:
        if data.get(field) is None or str(data[field]).strip() == "":
            return jsonify({
                "error": f"{field} is required"
            }), 400

    try:
        patient_id = int(data["patient_id"])
        doctor_id = int(data["doctor_id"])

        if patient_id <= 0 or doctor_id <= 0:
            raise ValueError("Invalid ID")

        followup_date = date.fromisoformat(
            data["followup_date"]
        )

    except (ValueError, TypeError):
        return jsonify({
            "error": "Invalid patient ID, doctor ID or follow-up date"
        }), 400

    patient = db.session.get(Patient, patient_id)
    doctor = db.session.get(Doctor, doctor_id)

    if patient is None:
        return jsonify({
            "error": "Patient does not exist"
        }), 404

    if doctor is None:
        return jsonify({
            "error": "Doctor does not exist"
        }), 404

    status = data.get("status") or "Pending"

    allowed_statuses = [
        "Pending",
        "Completed",
        "Cancelled"
    ]

    if status not in allowed_statuses:
        return jsonify({
            "error": "Status must be Pending, Completed or Cancelled"
        }), 400

    try:
        followup = Followup(
            patient_id=patient_id,
            doctor_id=doctor_id,
            followup_date=followup_date,
            status=status,
            remarks=data.get("remarks") or ""
        )

        db.session.add(followup)
        db.session.commit()

        return jsonify({
            "message": "Follow-up scheduled successfully",
            "followup_id": followup.followup_id,
            "patient_id": patient_id,
            "doctor_id": doctor_id
        }), 201

    except IntegrityError:
        db.session.rollback()

        return jsonify({
            "error": "Follow-up violates a database constraint"
        }), 409

    except Exception:
        db.session.rollback()

        return jsonify({
            "error": "Unable to schedule follow-up"
        }), 500