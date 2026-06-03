from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.db.models import Alert, Incident
from app.db.session import get_db
from app.schemas.dashboard import DashboardSummary, SeverityBreakdown

router = APIRouter(tags=["dashboard"])


@router.get("/summary", response_model=DashboardSummary)
def get_summary(db: Session = Depends(get_db)) -> DashboardSummary:
    active_alerts = db.execute(select(func.count(Alert.id)).where(Alert.status == "Open")).scalar_one()
    active_incidents = db.execute(select(func.count(Incident.id))).scalar_one()

    rows = db.execute(
        select(Alert.severity, func.count(Alert.id)).group_by(Alert.severity)
    ).all()
    by_sev = {severity: int(count) for severity, count in rows}

    breakdown = SeverityBreakdown(
        Critical=by_sev.get("Critical", 0),
        High=by_sev.get("High", 0),
        Medium=by_sev.get("Medium", 0),
        Low=by_sev.get("Low", 0),
    )

    return DashboardSummary(
        active_alerts=int(active_alerts),
        active_incidents=int(active_incidents),
        alerts_by_severity=breakdown,
    )
