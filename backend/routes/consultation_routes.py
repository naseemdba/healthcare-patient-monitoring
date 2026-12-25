from datetime import date

from flask import Blueprint, jsonify, request
from sqlalchemy.exc import IntegrityError
from database import db

from models.consultation import Consultation
from models.patient import Patient
from models.doctor import Doctor


consultation_bp = Blueprint("consultation_bp", __name__)


# ==========================================
# GET /consultations
# Retrieve consultation records
# ==========================================

@consultation_bp.route("/consultations", methods=["GET"])
def get_consultations():

    consultations = Consultation.query.order_by(
        Consultation.consultation_id
    ).all()

    result = []

    for consultation in consultations:

        patient = db.session.get(
            Patient, consultation.patient_id
        )

        doctor = db.session.get(
            Doctor, consultation.doctor_id
        )

        result.append({
            "consultation_id": consultation.consultation_id,
            "patient": (
                f"{patient.first_name} {patient.last_name}"
                if patient else "Unknown Patient"
            ),
            "doctor": (
                doctor.doctor_name
                if doctor else "Unknown Doctor"
            ),
            "consultation_date": (
                consultation.consultation_date.isoformat()
                if consultation.consultation_date else None
            ),
            "diagnosis": consultation.diagnosis,
            "prescription": consultation.prescription,
            "notes": consultation.notes
        })

    return jsonify(result), 200


# ==========================================
# POST /consultations
# Create a consultation
# ==========================================

@consultation_bp.route("/consultations", methods=["POST"])
def create_consultation():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "A JSON object is required"
        }), 400

    required_fields = [
        "patient_id",
        "doctor_id",
        "consultation_date",
        "diagnosis"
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

        consultation_date = date.fromisoformat(
            data["consultation_date"]
        )

    except (ValueError, TypeError):
        return jsonify({
            "error": "Invalid patient ID, doctor ID or consultation date"
        }), 400

    diagnosis = data["diagnosis"]

    if not isinstance(diagnosis, str) or not diagnosis.strip():
        return jsonify({
            "error": "Diagnosis must be a non-empty string"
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

    try:
        consultation = Consultation(
            patient_id=patient_id,
            doctor_id=doctor_id,
            consultation_date=consultation_date,
            diagnosis=diagnosis.strip(),
            prescription=data.get("prescription") or "",
            notes=data.get("notes") or ""
        )

        db.session.add(consultation)
        db.session.commit()

        return jsonify({
            "message": "Consultation created successfully",
            "consultation_id": consultation.consultation_id,
            "patient_id": patient_id,
            "doctor_id": doctor_id
        }), 201

    except IntegrityError:
        db.session.rollback()

        return jsonify({
            "error": "Consultation violates a database constraint"
        }), 409

    except Exception:
        db.session.rollback()

        return jsonify({
            "error": "Unable to create consultation"
        }), 500