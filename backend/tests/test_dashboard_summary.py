from fastapi.testclient import TestClient

from app.main import app


def test_summary_endpoint_shape() -> None:
    with TestClient(app) as client:
        resp = client.get("/summary")
        assert resp.status_code == 200
        data = resp.json()
        assert "active_alerts" in data
        assert "active_incidents" in data
        assert "alerts_by_severity" in data
        assert set(data["alerts_by_severity"].keys()) == {"Critical", "High", "Medium", "Low"}
