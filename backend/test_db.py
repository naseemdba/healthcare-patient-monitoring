import psycopg2

try:
    conn = psycopg2.connect(
        host="localhost",
        database="healthcaredb",
        user="healthadmin",
        password="Welcome123"
    )

    print("Database Connected Successfully")

except Exception as e:
    print("Error:", e)
    