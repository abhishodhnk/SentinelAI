from pydantic import BaseModel


class SeverityBreakdown(BaseModel):
    Critical: int = 0
    High: int = 0
    Medium: int = 0
    Low: int = 0


class DashboardSummary(BaseModel):
    active_alerts: int
    active_incidents: int
    alerts_by_severity: SeverityBreakdown
