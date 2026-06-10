# StartFix Backend — FastAPI + PostgreSQL

Lightweight async REST API for StartFix DTC store. Handles products, orders, bookings, and installation scheduling.

## Tech Stack

- **FastAPI** — Modern async web framework
- **Uvicorn** — ASGI server
- **SQLAlchemy** — ORM
- **PostgreSQL** — Database
- **Pydantic** — Data validation

## Project Structure

```
backend/
├── main.py             # FastAPI app, routes
├── requirements.txt    # Dependencies
├── .env.example        # Environment template
├── models/             # SQLAlchemy models (to add)
├── schemas/            # Pydantic schemas (to add)
└── routers/            # Endpoint grouping (to add)
```

## Getting Started

### Install dependencies
```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Configure environment
```bash
cp .env.example .env
# Edit .env with DATABASE_URL and SECRET_KEY
```

### Run development server
```bash
python main.py
```
API runs on **http://localhost:8000**
- Swagger UI: **http://localhost:8000/docs**
- ReDoc: **http://localhost:8000/redoc**

## Database Setup

PostgreSQL connection string in `.env`:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/startfix
```

On EasyPanel:
1. Create database `startfix`
2. Create role with connection privileges
3. Copy connection string to `.env`

## API Endpoints (Core)

- `GET /health` — Health check
- `GET /api/products` — List products
- `POST /api/orders` — Create order
- `POST /api/bookings` — Schedule installation
- `GET /api/orders/{id}/track` — Track order

## CORS Configuration

Configured for localhost:3000 and production domain startfix.com.

Update in `main.py`:
```python
allow_origins=["http://localhost:3000", "https://startfix.com"]
```

## Development

Auto-reload enabled. Modify `main.py` and changes are reflected immediately.

## Production Deployment

Use Gunicorn + Uvicorn:
```bash
gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app
```

Or Docker:
```bash
docker run -d -p 8000:8000 -e DATABASE_URL=... startfix-api
```
