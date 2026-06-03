from fastapi import APIRouter

from app.schemas.agents import (
    AlertTriageRequest,
    AlertTriageResponse,
    IncidentReportRequest,
    IncidentReportResponse,
    InvestigationRequest,
    InvestigationResponse,
    ThreatIntelRequest,
    ThreatIntelResponse,
)
from app.services.investigation import build_attack_chain
from app.services.reporting import generate_report
from app.services.threat_intel import enrich_ioc
from app.services.triage import triage_alert

router = APIRouter(prefix="/agents", tags=["agents"])


@router.post("/triage", response_model=AlertTriageResponse)
def alert_triage(req: AlertTriageRequest) -> AlertTriageResponse:
    return triage_alert(req)


@router.post("/threat-intel", response_model=ThreatIntelResponse)
def threat_intel(req: ThreatIntelRequest) -> ThreatIntelResponse:
    return enrich_ioc(req)


@router.post("/investigation", response_model=InvestigationResponse)
def investigation(req: InvestigationRequest) -> InvestigationResponse:
    return build_attack_chain(req)


@router.post("/report", response_model=IncidentReportResponse)
def incident_report(req: IncidentReportRequest) -> IncidentReportResponse:
    return generate_report(req)
