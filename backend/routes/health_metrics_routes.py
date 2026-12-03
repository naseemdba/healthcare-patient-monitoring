
from flask import Blueprint, jsonify

health_metrics_bp = Blueprint(
    "health_metrics_bp",
    __name__
)

@health_metrics_bp.route(
    "/health-metrics",
    methods=["GET"]
)
def get_health_metrics():

    return jsonify(
        {
            "status": "working"
        }
    )
