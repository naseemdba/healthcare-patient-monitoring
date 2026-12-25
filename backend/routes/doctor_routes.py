from flask import Blueprint, jsonify, request
from database import db
from models.doctor import Doctor
from sqlalchemy.exc import IntegrityError

doctor_bp = Blueprint("doctor_bp", __name__)


# ==========================================
# GET API - Retrieve all doctors
# ==========================================

@doctor_bp.route("/doctors", methods=["GET"])
def get_doctors():

    doctors = Doctor.query.order_by(Doctor.doctor_id).all()

    result = []

    for doctor in doctors:
        result.append({
            "doctor_id": doctor.doctor_id,
            "doctor_name": doctor.doctor_name,
            "specialization": doctor.specialization,
            "email": doctor.email
        })

    return jsonify(result), 200


# ==========================================
# POST API - Register a new doctor
# ==========================================

@doctor_bp.route("/doctors", methods=["POST"])
def create_doctor():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "A JSON object is required"
        }), 400

    required_fields = [
        "doctor_name",
        "specialization",
        "email"
    ]

    for field in required_fields:
        if not isinstance(data.get(field), str) or not data[field].strip():
            return jsonify({
                "error": f"{field} is required"
            }), 400

    try:
        doctor = Doctor(
            doctor_name=data["doctor_name"].strip(),
            specialization=data["specialization"].strip(),
            email=data["email"].strip()
        )

        db.session.add(doctor)
        db.session.commit()

        return jsonify({
            "message": "Doctor created successfully",
            "doctor_id": doctor.doctor_id,
            "doctor_name": doctor.doctor_name
        }), 201

    except IntegrityError:
        db.session.rollback()

        return jsonify({
            "error": "Doctor email already exists or violates a database constraint"
        }), 409

    except Exception:
        db.session.rollback()

        return jsonify({
            "error": "Unable to create doctor"
        }), 500
    