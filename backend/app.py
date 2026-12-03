# app.py

from flask import Flask
from config import Config
from database import db

app = Flask(__name__)

app.config.from_object(Config)

db.init_app(app)

@app.route("/")
def home():
    return {
        "application": "Healthcare Patient Monitoring System",
        "status": "Running"
    }

if __name__ == "__main__":
    app.run(debug=True)
    