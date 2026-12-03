from flask import Blueprint, jsonify
from models.doctor import Doctor

doctor_bp = Blueprint(
    "doctor_bp",
    __name__
)
@doctor_bp.route("/doctors", methods=["GET"])
def get_doctors():

    doctors = Doctor.query.all()

    result = []

    for doctor in doctors:
        result.append(
            {
                "doctor_id": doctor.doctor_id,
                "doctor_name": doctor.doctor_name,
                "specialization": doctor.specialization,
                "email": doctor.email
            }
        )

    return jsonify(result)
    