# الواجهة الخلفية & قاعدة البيانات

- Python FastAPI
- PostgreSQL database name: `startfix`
- Alembic migrations
- Pydantic models for validation
- Celery + Redis (optional) for background jobs (notifications, order processing)

## Endpoints key list
- /api/products
- /api/products/{slug}
- /api/orders
- /api/bookings
- /api/track
- /api/auth/admin

## Deployment on EasyPanel
- Use Docker Compose or Uvicorn + Gunicorn service
- Environment variables: DATABASE_URL, SECRET_KEY, S3_CONFIG, STRIPE_KEYS
