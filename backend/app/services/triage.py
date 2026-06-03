from __future__ import annotations

from app.schemas.agents import AlertTriageRequest, AlertTriageResponse


def triage_alert(req: AlertTriageRequest) -> AlertTriageResponse:
    event_type_lower = req.event_type.strip().lower()

    if "failed login" in event_type_lower or "login failed" in event_type_lower:
        return AlertTriageResponse(
            severity="High",
            confidence="95%",
            attack_type="Brute Force",
            mitre_techniques=["T1110"],
        )

    if "malware" in event_type_lower:
        return AlertTriageResponse(
            severity="Critical",
            confidence="90%",
            attack_type="Malware",
            mitre_techniques=["T1204"],
        )

    return AlertTriageResponse(
        severity="Medium",
        confidence="70%",
        attack_type="Suspicious Activity",
        mitre_techniques=[],
    )
