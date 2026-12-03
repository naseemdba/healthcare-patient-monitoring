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

@app.route("/db-test")
def db_test():
    try:
        with app.app_context():
            db.session.execute(db.text("SELECT 1"))
        return {"database": "Connected"}
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    app.run(debug=True)
    