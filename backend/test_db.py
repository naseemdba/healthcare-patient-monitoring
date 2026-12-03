import psycopg2

try:
    conn = psycopg2.connect(
        host="127.0.0.1",
        database="healthcaredb",
        user="healthadmin",
        password="HealthCare123"
    )

    print("Database Connected Successfully")

except Exception as e:
    print("Error:", e)
    