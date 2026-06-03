from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.models import Alert, Incident
from app.db.session import get_db
from app.schemas.entities import IncidentCreate, IncidentRead

router = APIRouter(prefix="/incidents", tags=["incidents"])


@router.get("", response_model=list[IncidentRead])
def list_incidents(db: Session = Depends(get_db)) -> list[IncidentRead]:
    rows = db.execute(select(Incident).order_by(Incident.id.desc())).scalars().all()
    return rows


@router.get("/{incident_id}", response_model=IncidentRead)
def get_incident(incident_id: int, db: Session = Depends(get_db)) -> IncidentRead:
    incident = db.get(Incident, incident_id)
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    return incident


@router.post("", response_model=IncidentRead)
def create_incident(payload: IncidentCreate, db: Session = Depends(get_db)) -> IncidentRead:
    alert = db.get(Alert, payload.alert_id)
    if not alert:
        raise HTTPException(status_code=400, detail="alert_id does not exist")

    incident = Incident(
        alert_id=payload.alert_id,
        summary=payload.summary,
        severity=payload.severity,
        recommendation=payload.recommendation,
    )
    db.add(incident)
    db.commit()
    db.refresh(incident)
    return incident
