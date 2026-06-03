from __future__ import annotations

from datetime import datetime

from pydantic import BaseModel, Field


class AlertCreate(BaseModel):
    timestamp: datetime | None = None
    source_ip: str | None = None
    destination_ip: str | None = None
    severity: str = Field(..., min_length=1)
    status: str = Field(..., min_length=1)
    description: str | None = None


class AlertRead(BaseModel):
    id: int
    timestamp: datetime
    source_ip: str | None
    destination_ip: str | None
    severity: str
    status: str
    description: str | None

    model_config = {"from_attributes": True}


class IncidentCreate(BaseModel):
    alert_id: int = Field(..., ge=1)
    summary: str | None = None
    severity: str = Field(..., min_length=1)
    recommendation: str | None = None


class IncidentRead(BaseModel):
    id: int
    alert_id: int
    summary: str | None
    severity: str
    recommendation: str | None

    model_config = {"from_attributes": True}
