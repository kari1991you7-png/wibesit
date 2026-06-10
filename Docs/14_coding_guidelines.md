# قواعد البرمجة (Guidelines)

## عامة
- استخدم TypeScript في الواجهة (Next.js + React) إن أمكن.
- فصل Presentation / Logic / API layers.

## Frontend
- React + Next.js (App Router optional)
- TailwindCSS for styling; design tokens in `tailwind.config.js`.
- Accessibility: semantic HTML, aria attributes for interactive components.
- Images: use Next/Image with optimized formats (AVIF/WebP).

## Backend
- Python FastAPI, Pydantic models for validation.
- Use async endpoints where I/O bound.
- Authentication: JWT for admin endpoints; orders via public endpoints.

## Database
- PostgreSQL `startfix` database; use migrations (Alembic).
- Use UUID primary keys.

## Testing
- Frontend: Jest + React Testing Library
- Backend: pytest with test database fixtures

## CI/CD
- GitHub Actions: lint, test, build, deploy

## Security
- Sanitize inputs, rate limit booking endpoints, store secrets in env, use HTTPS.
