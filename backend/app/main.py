from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.agents import router as agents_router
from app.api.alerts import router as alerts_router
from app.api.dashboard import router as dashboard_router
from app.api.health import router as health_router
from app.api.incidents import router as incidents_router
from app.api.rag import router as rag_router
from app.core.config import settings
from app.db.session import init_db

app = FastAPI(title=settings.api_title, version=settings.api_version)


@app.on_event("startup")
def _startup() -> None:
    init_db()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in settings.cors_allow_origins.split(",") if origin.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(health_router)
app.include_router(agents_router)
app.include_router(alerts_router)
app.include_router(incidents_router)
app.include_router(dashboard_router)
app.include_router(rag_router)
