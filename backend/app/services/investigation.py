from __future__ import annotations

from app.schemas.agents import (
    AttackChainStep,
    InvestigationRequest,
    InvestigationResponse,
)


def build_attack_chain(req: InvestigationRequest) -> InvestigationResponse:
    events_sorted = sorted(req.events, key=lambda e: e.timestamp)

    chain: list[AttackChainStep] = []
    order = 1

    def add_step(name: str, rationale: str) -> None:
        nonlocal order
        chain.append(AttackChainStep(order=order, name=name, rationale=rationale))
        order += 1

    event_types = " | ".join(e.event_type for e in events_sorted).lower()

    if "failed login" in event_types:
        add_step("Initial Access Attempt", "Observed failed login activity suggesting credential attack.")
    if "privilege" in event_types or "escalation" in event_types:
        add_step("Privilege Escalation", "Follow-on activity indicates elevated privilege attempt.")
    if "download" in event_types or "malware" in event_types:
        add_step("Payload Retrieval", "Events suggest malware/payload retrieval.")
    if "exfil" in event_types:
        add_step("Data Exfiltration", "Indicators suggest possible data transfer/exfiltration.")

    if not chain and events_sorted:
        add_step("Suspicious Activity", "Events require analyst review to determine intent.")

    return InvestigationResponse(attack_chain=chain, timeline=events_sorted)
