from flask import Blueprint, jsonify, request

from database import db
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


@patient_bp.route("/patients", methods=["POST"])
def create_patient():

    data = request.get_json()

    patient = Patient(
        first_name=data["first_name"],
        last_name=data["last_name"],
        gender=data["gender"],
        phone=data["phone"],
        email=data["email"]
    )

    db.session.add(patient)
    db.session.commit()

    return jsonify(
        {
            "message": "Patient created successfully"
        }
    ), 201
