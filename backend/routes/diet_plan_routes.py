from flask import Blueprint, jsonify

from models.diet_plan import DietPlan
from models.patient import Patient

diet_plan_bp = Blueprint(
    "diet_plan_bp",
    __name__
)

@diet_plan_bp.route(
    "/diet-plans",
    methods=["GET"]
)
def get_diet_plans():

    plans = DietPlan.query.all()

    result = []

    for plan in plans:

        patient = Patient.query.get(
            plan.patient_id
        )

        result.append(
            {
                "patient":
                    f"{patient.first_name} {patient.last_name}",

                "diet_type":
                    plan.diet_type,

                "instructions":
                    plan.instructions,

                "start_date":
                    str(plan.start_date),

                "end_date":
                    str(plan.end_date)
            }
        )

    return jsonify(result)
