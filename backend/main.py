from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

# Lifespan context
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("StartFix API Starting...")
    yield
    # Shutdown
    print("StartFix API Shutting down...")

# Initialize FastAPI app
app = FastAPI(
    title="StartFix API",
    description="API for StartFix — Premium battery clamps and installation",
    version="0.1.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://startfix.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check
@app.get("/health")
def health():
    return {"status": "ok", "service": "StartFix API v0.1.0"}

# Root
@app.get("/")
def root():
    return {"message": "Welcome to StartFix API"}

# Products endpoint (placeholder)
@app.get("/api/products")
def get_products():
    return {
        "products": [
            {
                "id": 1,
                "name_ar": "مشبك البطارية النحاسي",
                "name_en": "Copper Battery Clamp",
                "price": 12000,  # SAR cents
                "description_ar": "مشبك نحاسي ثقيل قابل للتعديل",
                "sku": "CLAMP-001"
            }
        ]
    }

# Orders endpoint (placeholder)
@app.post("/api/orders")
def create_order(order_data: dict):
    return {"order_id": 1001, "status": "pending", "message": "Order created"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
