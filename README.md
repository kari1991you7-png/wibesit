# StartFix — DTC Store (Next.js + FastAPI + PostgreSQL)

Premium automotive battery clamps and professional installation services. Arabic-first DTC ecommerce platform for Saudi Arabian and Lebanese markets.

## Project Structure

```
.
├── frontend/          # Next.js React app (Tailwind CSS)
├── backend/           # FastAPI Python server
├── Docs/              # Complete brand, design & technical documentation
├── .mcp/              # MCP context placeholder
└── api/example/       # Example integration
```

## Quick Start

### Prerequisites
- Node.js 18+
- Python 3.9+
- PostgreSQL (via EasyPanel or local)

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Runs on **http://localhost:3000**

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```
Runs on **http://localhost:8000**

API docs: **http://localhost:8000/docs**

## Environment Configuration

Create `backend/.env`:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/startfix
SECRET_KEY=your_secret_key_here
DEBUG=True
```

## Documentation

All brand, product, design, UX, and technical documentation is in `/Docs`:
- Brand positioning (01_brand_positioning.md)
- Product strategy (02_offer_strategy.md)
- Design system (12_design_system.md)
- Architecture (11_site_architecture.md)
- SEO, Performance, Mobile‑First strategies
