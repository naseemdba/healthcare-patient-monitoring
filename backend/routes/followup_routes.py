from flask import Blueprint, jsonify

from models.followup import Followup
from models.patient import Patient
from models.doctor import Doctor

followup_bp = Blueprint(
    "followup_bp",
    __name__
)

@followup_bp.route(
    "/followups",
    methods=["GET"]
)
def get_followups():

    followups = Followup.query.all()

    result = []

    for followup in followups:

        patient = Patient.query.get(
            followup.patient_id
        )

        doctor = Doctor.query.get(
            followup.doctor_id
        )

        result.append(
            {
                "patient":
                    f"{patient.first_name} {patient.last_name}",

                "doctor":
                    doctor.doctor_name,

                "followup_date":
                    str(followup.followup_date),

                "status":
                    followup.status,

                "remarks":
                    followup.remarks
            }
        )

    return jsonify(result)