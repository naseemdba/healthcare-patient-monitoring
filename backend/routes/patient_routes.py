from flask import Blueprint, jsonify
from models.patient import Patient

patient_bp = Blueprint(
    "patient_bp",
    __name__
)

@patient_bp.route("/patients", methods=["GET"])
def get_patients():

    patients = Patient.query.all()

    result = []

    for patient in patients:

        result.append(
            {
                "patient_id": patient.patient_id,
                "first_name": patient.first_name,
                "last_name": patient.last_name,
                "gender": patient.gender,
                "phone": patient.phone,
                "email": patient.email
            }
        )

    return jsonify(result)
    