from __future__ import annotations

from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.models import Alert
from app.db.session import get_db
from app.schemas.entities import AlertCreate, AlertRead

router = APIRouter(prefix="/alerts", tags=["alerts"])


@router.get("", response_model=list[AlertRead])
def list_alerts(db: Session = Depends(get_db)) -> list[AlertRead]:
    rows = db.execute(select(Alert).order_by(Alert.timestamp.desc())).scalars().all()
    return rows


@router.get("/{alert_id}", response_model=AlertRead)
def get_alert(alert_id: int, db: Session = Depends(get_db)) -> AlertRead:
    alert = db.get(Alert, alert_id)
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    return alert


@router.post("", response_model=AlertRead)
def create_alert(payload: AlertCreate, db: Session = Depends(get_db)) -> AlertRead:
    ts = payload.timestamp or datetime.now(timezone.utc)
    alert = Alert(
        timestamp=ts,
        source_ip=payload.source_ip,
        destination_ip=payload.destination_ip,
        severity=payload.severity,
        status=payload.status,
        description=payload.description,
    )
    db.add(alert)
    db.commit()
    db.refresh(alert)
    return alert
