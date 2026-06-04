<div align="center">

```
███████╗███████╗███╗   ██╗████████╗██╗███╗   ██╗███████╗██╗      █████╗ ██╗
██╔════╝██╔════╝████╗  ██║╚══██╔══╝██║████╗  ██║██╔════╝██║     ██╔══██╗██║
███████╗█████╗  ██╔██╗ ██║   ██║   ██║██╔██╗ ██║█████╗  ██║     ███████║██║
╚════██║██╔══╝  ██║╚██╗██║   ██║   ██║██║╚██╗██║██╔══╝  ██║     ██╔══██║██║
███████║███████╗██║ ╚████║   ██║   ██║██║ ╚████║███████╗███████╗██║  ██║██║
╚══════╝╚══════╝╚═╝  ╚═══╝   ╚═╝   ╚═╝╚═╝  ╚═══╝╚══════╝╚══════╝╚═╝  ╚═╝╚═╝
```

**AI-Powered SOC Analyst Assistant**

*Automate alert triage · Enrich IOCs · Map MITRE ATT&CK · Generate incident reports — at machine speed.*

---

[![FastAPI](https://img.shields.io/badge/API-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/UI-React-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![PostgreSQL](https://img.shields.io/badge/DB-PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://postgresql.org)
[![ChromaDB](https://img.shields.io/badge/VectorDB-ChromaDB-FF6B35?style=flat-square)](https://www.trychroma.com)
[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=flat-square&logo=python&logoColor=white)](https://python.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

</div>

---

## What is SentinelAI?

SentinelAI is an **AI-native Security Operations Center (SOC) assistant** that combines large language models with a RAG knowledge base to automate the most time-intensive analyst workflows — from first-look alert triage to final incident report generation.

> Analysts spend up to 70% of their time on repetitive triage and enrichment tasks. SentinelAI takes those off their plate so they can focus on what matters: decisions, not data wrangling.

---

## ✦ Core Capabilities

| Capability | Description |
|---|---|
| **Alert Triage** | Automatically classifies alert severity, assigns priority, and filters noise |
| **Threat Intelligence** | Enriches IOCs (IPs, hashes, domains) against threat feeds and internal KB |
| **Investigation** | Correlates events, surfaces lateral movement, reconstructs attack chains |
| **Incident Reporting** | Generates structured incident summaries ready for SIEM or ticket systems |
| **MITRE ATT&CK Mapping** | Tags findings to tactics, techniques, and sub-techniques automatically |
| **RAG Knowledge Base** | Ingests and queries internal runbooks, threat intel docs, and MITRE data |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        React Frontend                        │
│              Dashboard · Alerts · Incidents · Reports        │
└──────────────────────────┬──────────────────────────────────┘
                           │ REST
┌──────────────────────────▼──────────────────────────────────┐
│                      FastAPI Backend                         │
│                                                              │
│   ┌────────────┐  ┌──────────────┐  ┌───────────────────┐   │
│   │  Triage    │  │    Threat    │  │   Investigation   │   │
│   │  Agent     │  │  Intel Agent │  │      Agent        │   │
│   └────────────┘  └──────────────┘  └───────────────────┘   │
│                                                              │
│   ┌───────────────────────────────────────────────────────┐  │
│   │              Incident Report Agent                    │  │
│   └───────────────────────────────────────────────────────┘  │
└──────┬──────────────────────────────────────┬───────────────┘
       │                                      │
┌──────▼──────┐                    ┌──────────▼──────────┐
│ PostgreSQL  │                    │      ChromaDB        │
│  (Alerts,   │                    │  (RAG Knowledge     │
│  Incidents) │                    │      Base)           │
└─────────────┘                    └─────────────────────┘
                                            │
                              ┌─────────────▼─────────────┐
                              │  LLM Provider (Pluggable) │
                              │  Gemini · OpenAI · Llama  │
                              └───────────────────────────┘
```

---

## Quickstart

### Prerequisites

- Python 3.11+
- Node.js 18+
- Docker (optional, for PostgreSQL)

---

### 1 — Backend (FastAPI)

```powershell
cd c:\Dev\SentinelAI\backend

python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt

uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend runs at **`http://127.0.0.1:8000`** · Interactive docs at **`/docs`**

---

### 2 — Frontend (React + Vite)

```powershell
cd c:\Dev\SentinelAI\frontend
npm install
npm run dev
```

Frontend runs at **`http://localhost:5173`**

---

### 3 — Database (Optional: PostgreSQL via Docker)

```powershell
# From project root
docker compose up -d

# Start backend with Postgres
$env:SENTINELAI_DATABASE_URL = "postgresql+psycopg://sentinelai:sentinelai@localhost:5432/sentinelai"
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

> By default, SentinelAI uses **SQLite** — no Docker required to get started.

---

## API Reference

### Agent Endpoints

| Method | Path | Description |
|---|---|---|
| `POST` | `/agents/triage` | Run alert triage agent |
| `POST` | `/agents/threat-intel` | Run threat intelligence enrichment |
| `POST` | `/agents/investigation` | Run investigation agent |
| `POST` | `/agents/report` | Generate incident report |

### Data Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/alerts` | List all alerts |
| `POST` | `/alerts` | Create alert |
| `GET` | `/alerts/{id}` | Get alert by ID |
| `GET` | `/incidents` | List all incidents |
| `POST` | `/incidents` | Create incident |
| `GET` | `/incidents/{id}` | Get incident by ID |
| `GET` | `/summary` | Dashboard summary stats |
| `GET` | `/health` | Health check |

### RAG Endpoints

| Method | Path | Description |
|---|---|---|
| `POST` | `/rag/ingest` | Ingest documents into knowledge base |
| `POST` | `/rag/query` | Query knowledge base |

---

## RAG Knowledge Base

SentinelAI's RAG pipeline (powered by ChromaDB) lets you ingest MITRE ATT&CK data, threat intel reports, internal runbooks, and SOC procedures — then query them semantically at investigation time.

**Ingest a document:**

```powershell
curl -X POST http://127.0.0.1:8000/rag/ingest `
  -H "Content-Type: application/json" `
  -d '{
    "documents": [
      {
        "id": "t1110",
        "text": "MITRE ATT&CK T1110 Brute Force: Adversaries may use brute force techniques...",
        "metadata": {"source": "mitre", "tactic": "credential-access"}
      }
    ]
  }'
```

**Query the knowledge base:**

```powershell
curl -X POST http://127.0.0.1:8000/rag/query `
  -H "Content-Type: application/json" `
  -d '{"query": "brute force credential stuffing", "top_k": 5}'
```

---

## Configuration

### Backend Environment Variables

| Variable | Default | Description |
|---|---|---|
| `SENTINELAI_DATABASE_URL` | `sqlite:///./sentinelai.db` | SQLAlchemy DB connection string |
| `SENTINELAI_CORS_ALLOW_ORIGINS` | `*` | CORS allowed origins |
| `SENTINELAI_CHROMA_PATH` | `./chroma` | ChromaDB persistence directory |
| `SENTINELAI_CHROMA_COLLECTION` | `sentinelai_kb` | ChromaDB collection name |

### Frontend Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | `http://127.0.0.1:8000` | Backend API base URL |

---

## Project Structure

```
SentinelAI/
├── backend/
│   ├── app/
│   │   ├── main.py            # FastAPI app entrypoint
│   │   ├── agents/            # Triage, ThreatIntel, Investigation, Report
│   │   ├── api/               # Route handlers
│   │   ├── models/            # SQLAlchemy models
│   │   └── rag/               # ChromaDB ingestion & query
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── pages/             # Dashboard, Alerts, Incidents
│   │   └── components/        # Shared UI components
│   └── package.json
├── docs/
│   ├── phase-1-product-definition.md
│   └── schema.sql
└── docker-compose.yml
```

---

## Roadmap

- [x] Phase 1 — Product definition, schema design, agent architecture
- [x] Phase 2 — Backend scaffold (FastAPI + agents + RAG), React frontend scaffold
- [ ] Phase 3 — LLM integration (Gemini / OpenAI / Llama), agent logic implementation
- [ ] Phase 4 — SIEM connectors (Splunk, Elastic, Sentinel)
- [ ] Phase 5 — Playbook automation, SOAR integration
- [ ] Phase 6 — Multi-tenant support, RBAC

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Backend | FastAPI, Python 3.11+ |
| Database | PostgreSQL (prod) · SQLite (dev) |
| Vector DB | ChromaDB |
| LLM | Gemini · OpenAI · Llama *(pluggable)* |
| ORM | SQLAlchemy |
| Containerization | Docker Compose |

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push to the branch: `git push origin feat/your-feature`
5. Open a Pull Request

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

---

## License

MIT License — see [LICENSE](LICENSE) for details.

---

<div align="center">

Built for security teams who need to move faster than the threat.

</div>
