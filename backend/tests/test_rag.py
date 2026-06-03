from fastapi.testclient import TestClient

from app.main import app


def test_rag_ingest_and_query() -> None:
    with TestClient(app) as client:
        ingest = client.post(
            "/rag/ingest",
            json={
                "documents": [
                    {
                        "id": "doc1",
                        "text": "MITRE ATT&CK T1110 Brute Force: adversaries may attempt to guess passwords.",
                        "metadata": {"source": "test"},
                    },
                    {
                        "id": "doc2",
                        "text": "OWASP: use MFA and rate limiting to reduce credential stuffing risk.",
                        "metadata": {"source": "test"},
                    },
                ]
            },
        )
        assert ingest.status_code == 200
        assert ingest.json()["ingested"] == 2

        query = client.post("/rag/query", json={"query": "brute force password guessing", "top_k": 3})
        assert query.status_code == 200
        data = query.json()
        assert data["query"]
        assert len(data["matches"]) >= 1
        assert any("T1110" in m["text"] or "Brute Force" in m["text"] for m in data["matches"])
