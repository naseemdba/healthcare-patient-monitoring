from flask import Blueprint, jsonify, request
from database import db

from models.consultation import Consultation
from models.patient import Patient
from models.doctor import Doctor

consultation_bp = Blueprint(
    "consultation_bp",
    __name__
)

# GET
def get_consultations():
    ...

# POST
def create_consultation():
    ...
@consultation_bp.route(
    "/consultations",
    methods=["GET"]
)
def get_consultations():

    consultations = Consultation.query.all()

    result = []

    for consultation in consultations:

        patient = Patient.query.get(
            consultation.patient_id
        )

        doctor = Doctor.query.get(
            consultation.doctor_id
        )

        result.append(
            {
                "consultation_id":
                    consultation.consultation_id,

                "patient":
                    f"{patient.first_name} {patient.last_name}",

                "doctor":
                    doctor.doctor_name,

                "consultation_date":
                    str(consultation.consultation_date),

                "diagnosis":
                    consultation.diagnosis,

                "prescription":
                    consultation.prescription
            }
        )

    return jsonify(result)
@consultation_bp.route(
    "/consultations",
    methods=["POST"]
)
def create_consultation():

    data = request.get_json()

    consultation = Consultation(
        patient_id=data["patient_id"],
        doctor_id=data["doctor_id"],
        consultation_date=data["consultation_date"],
        diagnosis=data["diagnosis"],
        prescription=data["prescription"],
        notes=data["notes"]
    )

    db.session.add(consultation)
    db.session.commit()

    return jsonify(
        {
            "message": "Consultation created successfully"
        }
    ), 201
