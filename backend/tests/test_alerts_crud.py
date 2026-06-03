from fastapi.testclient import TestClient

from app.main import app


def test_create_and_list_alerts() -> None:
    with TestClient(app) as client:
        create = client.post(
            "/alerts",
            json={
                "severity": "Critical",
                "status": "Open",
                "description": "Test alert",
                "source_ip": "203.0.113.10",
            },
        )
        assert create.status_code == 200
        created = create.json()
        assert created["id"]

        listing = client.get("/alerts")
        assert listing.status_code == 200
        data = listing.json()
        assert isinstance(data, list)
        assert any(a["id"] == created["id"] for a in data)
