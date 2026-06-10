# معمارية الموقع بالكامل

## صفحات رئيسية
- `/` — الصفحة الرئيسية
- `/product/[slug]` — صفحة المنتج
- `/collections` — صفحة المجموعات
- `/about` — من نحن
- `/contact` — اتصل بنا
- `/faq` — الأسئلة الشائعة
- `/track-order` — تتبع الطلب
- `/privacy` — سياسة الخصوصية
- `/terms` — الشروط والأحكام
- `/cart` — سلة
- `/checkout` — صفحة الدفع

## Routes API (FastAPI)
- `GET /api/products` — list
- `GET /api/products/{id}` — detail
- `POST /api/orders` — create order
- `GET /api/orders/{id}/track` — tracking
- `POST /api/auth/login` — auth
- `POST /api/booking` — schedule installation

## Data model (PostgreSQL)
- products (id, name_ar, name_en, slug, description_ar, description_en, price_cents, sku, stock, specs_json, created_at)
- customers (id, name, phone, email, address_json)
- orders (id, customer_id, total_cents, status, items_json, created_at)
- bookings (id, order_id, date, timeslot, technician_id, status)
- technicians (id, name, phone, region)

## Deployment
- Frontend: Next.js static + serverless API routes where needed
- Backend: FastAPI on EasyPanel (uvicorn + gunicorn) connected to PostgreSQL `startfix`
- Storage: S3‑compatible bucket for images
- CI/CD: GitHub Actions -> deploy to server via Docker or direct push
