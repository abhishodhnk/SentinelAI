from __future__ import annotations

from datetime import datetime, timezone

from app.schemas.agents import ThreatIntelRequest, ThreatIntelResponse


def enrich_ioc(req: ThreatIntelRequest) -> ThreatIntelResponse:
    value = req.ioc_value.strip()

    # Placeholder heuristic scoring to keep Phase 2 runnable without external API keys.
    score = 50
    source = "local-heuristic"

    if req.ioc_type == "ip":
        if value.startswith("10.") or value.startswith("192.168.") or value.startswith("172.16."):
            score = 10
        else:
            score = 60

    if req.ioc_type == "domain" and any(value.endswith(tld) for tld in (".zip", ".top", ".xyz")):
        score = 75

    if req.ioc_type == "url" and ("/login" in value.lower() or "paste" in value.lower()):
        score = 65

    if req.ioc_type == "hash" and len(value) in (32, 40, 64):
        score = 70

    return ThreatIntelResponse(
        ioc_type=req.ioc_type,
        ioc_value=value,
        reputation_score=score,
        source=source,
        last_checked_at=datetime.now(timezone.utc),
    )
