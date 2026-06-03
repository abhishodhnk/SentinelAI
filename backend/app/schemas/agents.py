from __future__ import annotations

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


# Agent 1: Alert Triage
class AlertTriageRequest(BaseModel):
    event_id: int = Field(..., ge=1)
    source_ip: str
    event_type: str


class AlertTriageResponse(BaseModel):
    severity: Literal["Low", "Medium", "High", "Critical"]
    confidence: str
    attack_type: str
    mitre_techniques: list[str] = []


# Agent 2: Threat Intelligence
IocType = Literal["ip", "domain", "url", "hash"]


class ThreatIntelRequest(BaseModel):
    ioc_type: IocType
    ioc_value: str


class ThreatIntelResponse(BaseModel):
    ioc_type: IocType
    ioc_value: str
    reputation_score: int = Field(..., ge=0, le=100)
    source: str
    last_checked_at: datetime


# Agent 3: Investigation
class InvestigationEvent(BaseModel):
    timestamp: datetime
    event_type: str
    source_ip: str | None = None
    destination_ip: str | None = None
    description: str | None = None


class InvestigationRequest(BaseModel):
    events: list[InvestigationEvent] = Field(default_factory=list)


class AttackChainStep(BaseModel):
    order: int = Field(..., ge=1)
    name: str
    rationale: str


class InvestigationResponse(BaseModel):
    attack_chain: list[AttackChainStep]
    timeline: list[InvestigationEvent]


# Agent 4: Incident Report
class IncidentReportRequest(BaseModel):
    incident_title: str
    triage: AlertTriageResponse | None = None
    threat_intel: list[ThreatIntelResponse] = Field(default_factory=list)
    investigation: InvestigationResponse | None = None


class IncidentReportResponse(BaseModel):
    executive_summary: str
    technical_findings: str
    indicators_of_compromise: list[str]
    recommended_actions: list[str]
    mitre_attack_techniques: list[str]
