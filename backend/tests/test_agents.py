from fastapi.testclient import TestClient

from app.main import app


def test_health_ok() -> None:
    with TestClient(app) as client:
        resp = client.get("/health")
        assert resp.status_code == 200
        assert resp.json()["status"] == "ok"


def test_triage_failed_login() -> None:
    with TestClient(app) as client:
        resp = client.post(
            "/agents/triage",
            json={"event_id": 1001, "source_ip": "192.168.1.15", "event_type": "Failed Login"},
        )
        assert resp.status_code == 200
        data = resp.json()
        assert data["severity"] == "High"
        assert data["attack_type"] == "Brute Force"
