# StartFix Frontend — Next.js + Tailwind CSS

React-based frontend for StartFix DTC store. Responsive, Arabic‑first, optimized for SEO and conversion.

## Tech Stack

- **Next.js 14** — React framework
- **React 18** — UI library
- **TailwindCSS 3** — Utility CSS
- **TypeScript** — Type safety
- **React Query** — Data fetching
- **Axios** — HTTP client

## Project Structure

```
frontend/
├── pages/              # Next.js routes
│   ├── index.tsx       # Homepage
│   ├── _app.tsx        # App wrapper
│   └── [other pages]
├── components/         # React components
├── styles/             # Global CSS & Tailwind
├── lib/                # Utilities, API client
├── public/             # Static assets
└── next.config.js      # Next.js configuration
```

## Getting Started

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Build for production
```bash
npm run build
npm start
```

## Configuration

Environment variables in `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Design System

Colors & typography defined in `tailwind.config.js`:
- Primary: `#0B3D91` (Deep Steel Blue)
- Accent: `#E6A12C` (Warm Gold)
- Fonts: Cairo, Noto Sans Arabic, Inter

## API Integration

All API calls to backend FastAPI at `NEXT_PUBLIC_API_URL` (default: localhost:8000).

Example:
```typescript
const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/products`);
```

## Mobile First

All designs start at 360px and scale up. Test with Chrome DevTools mobile view.
