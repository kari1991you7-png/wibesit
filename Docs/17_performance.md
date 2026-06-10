# تحسين الأداء

## مبادئ
- Mobile‑first performance budget (<= 2s LCP on 4G)
- Optimize images (AVIF/WebP), use responsive sizes
- Critical CSS with Tailwind purge
- Cache headers, CDN for static assets

## Frontend best practices
- Use Next.js Image and ISR for product pages
- Avoid large client bundles; split code, use dynamic imports
- Prefetch only necessary routes

## Backend
- Use DB indexes for queries, connection pooling
- Rate limit expensive endpoints
