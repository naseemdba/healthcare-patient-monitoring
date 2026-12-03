from flask import Blueprint, jsonify
from models.consultation import Consultation
from models.patient import Patient
from models.doctor import Doctor

consultation_bp = Blueprint(
    "consultation_bp",
    __name__
)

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
    