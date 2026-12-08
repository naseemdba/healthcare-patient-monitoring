from flask import Blueprint, jsonify
from models.health_metrics import HealthMetrics
from models.patient import Patient

health_metrics_bp = Blueprint(
    "health_metrics_bp",
    __name__
)

@health_metrics_bp.route(
    "/health-metrics",
    methods=["GET"]
)
def get_health_metrics():

    metrics = HealthMetrics.query.all()

    result = []

    for metric in metrics:

        patient = Patient.query.get(
            metric.patient_id
        )

        result.append(
            {
                "patient":
                    f"{patient.first_name} {patient.last_name}",

                "weight":
                    float(metric.weight),

                "blood_pressure":
                    metric.blood_pressure,

                "blood_sugar":
                    float(metric.blood_sugar),

                "heart_rate":
                    metric.heart_rate,

                "record_date":
                    str(metric.record_date)
            }
        )

    return jsonify(result)