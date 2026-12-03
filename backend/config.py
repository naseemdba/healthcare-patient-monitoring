# config.py

class Config:
    SQLALCHEMY_DATABASE_URI = (
        "postgresql://healthadmin:Welcome123@localhost:5432/healthcaredb"
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False
    