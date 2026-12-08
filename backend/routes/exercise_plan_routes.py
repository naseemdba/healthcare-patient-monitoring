from flask import Blueprint, jsonify

from models.exercise_plan import ExercisePlan
from models.patient import Patient

exercise_plan_bp = Blueprint(
    "exercise_plan_bp",
    __name__
)

@exercise_plan_bp.route(
    "/exercise-plans",
    methods=["GET"]
)
def get_exercise_plans():

    plans = ExercisePlan.query.all()

    result = []

    for plan in plans:

        patient = Patient.query.get(
            plan.patient_id
        )

        result.append(
            {
                "patient":
                    f"{patient.first_name} {patient.last_name}",

                "exercise_type":
                    plan.exercise_type,

                "duration_minutes":
                    plan.duration_minutes,

                "frequency":
                    plan.frequency
            }
        )

    return jsonify(result)