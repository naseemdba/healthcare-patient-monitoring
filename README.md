# 🏥 Healthcare Patient Monitoring System

A capstone project for managing patients, doctors, consultations, health metrics, follow-ups, diet plans and exercise plans. It uses a React dashboard, a Flask REST API and a PostgreSQL database.

> **Note:** This is a learning project that runs locally with sample data. It has no authentication or encryption and must not be used with real patient information.

## Features

- Dashboard showing patients, doctors, consultations, health metrics, follow-ups, diet plans and exercise plans
- Forms for adding new records from the browser
- REST API with `GET` and `POST` for all seven resources
- Relational schema with foreign keys between patients, doctors and clinical records

## Architecture
<img width="446" height="139" alt="image" src="https://github.com/user-attachments/assets/5102ea84-df0a-431f-9b8d-8b59a754db99" />


```mermaid
flowchart LR
    UI["React dashboard<br/>:3000"] --> API["Flask REST API<br/>:5000"]
    API --> DB[("PostgreSQL 16<br/>Docker :5432")]
```

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19 (Create React App) |
| Backend | Python 3.12, Flask 3.1, Flask-SQLAlchemy, Flask-CORS |
| Database | PostgreSQL 16 |
| Local runtime | Docker (database only) |

## Getting started

### Prerequisites

- Git
- Docker
- Python 3.12
- Node.js and npm

### 1. Clone the repository

```bash
git clone https://github.com/naseemdba/healthcare-patient-monitoring.git
cd healthcare-patient-monitoring
```

### 2. Start PostgreSQL

Replace `<DB_PASSWORD>` with the password used in `backend/config.py`.

```bash
docker run -d --name healthcare-postgres -e POSTGRES_USER=healthadmin -e POSTGRES_PASSWORD=<DB_PASSWORD> -e POSTGRES_DB=healthcaredb -p 5432:5432 postgres:16
```

If PostgreSQL is also installed on your machine, stop that service first so it does not occupy port 5432.

### 3. Create the tables and load sample data

Wait a few seconds for the database to start. The `patient` and `doctor` tables must be created first because the other tables reference them.

```bash
docker cp database healthcare-postgres:/tmp/database

docker exec healthcare-postgres psql -U healthadmin -d healthcaredb -v ON_ERROR_STOP=1 -f /tmp/database/schema/04_patient.sql -f /tmp/database/schema/05_doctor.sql -f /tmp/database/schema/01_consultation.sql -f /tmp/database/schema/02_followup.sql -f /tmp/database/schema/03_health_metrics.sql -f /tmp/database/schema/06_diet_plan.sql -f /tmp/database/schema/07_exercise_plan.sql -f /tmp/database/data/sample_data.sql
```

### 4. Run the backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

The API runs at `http://127.0.0.1:5000`. Open `http://127.0.0.1:5000/db-test` to check the database connection.

### 5. Run the frontend

In a second terminal, from the repository root:

```bash
cd frontend
npm install
npm start
```

Open `http://localhost:3000`.

## API reference

| Endpoint | Methods | Required fields for `POST` |
|---|---|---|
| `/patients` | GET, POST | `first_name`, `last_name`, `gender`, `phone`, `email` |
| `/doctors` | GET, POST | `doctor_name`, `specialization`, `email` |
| `/consultations` | GET, POST | `patient_id`, `doctor_id`, `consultation_date`, `diagnosis` |
| `/health-metrics` | GET, POST | `patient_id`, `weight`, `blood_pressure`, `blood_sugar`, `heart_rate`, `record_date` |
| `/followups` | GET, POST | `patient_id`, `doctor_id`, `followup_date` |
| `/diet-plans` | GET, POST | `patient_id`, `diet_type`, `instructions`, `start_date`, `end_date` |
| `/exercise-plans` | GET, POST | `patient_id`, `exercise_type`, `duration_minutes`, `frequency` |

Dates use the `YYYY-MM-DD` format. Follow-up `status` can be `Pending` (default), `Completed` or `Cancelled`.

Example:

```bash
curl -X POST http://127.0.0.1:5000/doctors \
  -H "Content-Type: application/json" \
  -d '{"doctor_name":"Dr Test","specialization":"General Medicine","email":"dr.test@example.com"}'
```

## Database

| Table | Purpose |
|---|---|
| `patient` | Patient details |
| `doctor` | Doctor details |
| `consultation` | Diagnosis and prescription per visit |
| `health_metrics` | Weight, blood pressure, blood sugar and heart rate |
| `followup` | Follow-up appointments |
| `diet_plan` | Diet recommendations |
| `exercise_plan` | Exercise recommendations |

See [database design](docs/database-design.md) and the [ER diagram](docs/erd-diagram.md).

## Project structure

```text
├── backend/       Flask app, models and routes
├── frontend/      React dashboard
├── database/      Schema, sample data, queries and backup
├── docs/          Objective and design documents
├── screenshots/   Application screenshots
├── terraform/     Planned
├── kubernetes/    Planned
├── ansible/       Planned
└── monitoring/    Planned
```

## Known limitations

- Database credentials are hardcoded and Flask runs in debug mode.
- There is no login or role-based access.
- `POST /patients` and `POST /health-metrics` have no input validation.
- `GET /health-metrics` fails if a record has no weight or blood sugar value.

## Roadmap

- [x] Database design
- [x] Flask REST API
- [x] React dashboard
- [ ] Dockerfiles for the backend and frontend
- [ ] CI/CD with GitHub Actions
- [ ] AWS infrastructure with Terraform
- [ ] Deployment to Kubernetes (EKS) with Ansible automation
- [ ] Monitoring with Prometheus and Grafana
- [ ] PostgreSQL migration from AWS to Azure

## Author

GitHub: [@naseemdba](https://github.com/naseemdba)
