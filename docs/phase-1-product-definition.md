# SentinelAI — Phase 1: Product Definition

## Project Name
**SentinelAI — AI-Powered SOC Analyst Assistant**

## Elevator Pitch
SentinelAI is an AI-powered Security Operations Center (SOC) assistant that automates alert triage, threat investigation, IOC enrichment, incident summarization, MITRE ATT&CK mapping, and remediation recommendations using machine learning and LLMs.

## Target Users
- SOC Analysts (primary)
- Incident Responders (secondary)
- Security Leads / Managers (consumers of executive summaries)

## Goals (Phase 1)
- Provide a consistent workflow to triage alerts, enrich IOCs, correlate activity into an attack chain, and generate incident reports.
- Establish a clear agent boundary model (4 agents) and data contracts.
- Define database entities needed to support alerts, incidents, enrichment, and users.

## System Architecture

```text
                ┌──────────────┐
                │ SOC Analyst   │
                └──────┬───────┘
                       │
                       ▼
                ┌──────────────┐
                │ React Frontend│
                └──────┬───────┘
                       │
                       ▼
                ┌──────────────┐
                │ FastAPI API   │
                └──────┬───────┘
                       │
        ┌──────────────┼──────────────┐
        ▼              ▼              ▼
  Alert Agent   Threat Intel Agent  Report Agent
        ▼              ▼              ▼
     PostgreSQL     Vector DB     LLM Engine
        ▼              ▼              ▼
       Logs        Knowledge Base
```

Notes:
- The **Investigation Agent** runs via the FastAPI layer as a separate agent service/module (not shown in the original diagram block), correlating events across alerts/logs and producing an attack chain.
- The **Vector DB** stores embeddings for the cybersecurity knowledge base used by RAG.

## AI Agents (4)

### Agent 1: Alert Triage Agent
**Purpose**: Analyze security alerts and assign severity/confidence + attack classification.

**Input (example)**
```json
{
  "event_id": 1001,
  "source_ip": "192.168.1.15",
  "event_type": "Failed Login"
}
```

**Output (example)**
```json
{
  "severity": "High",
  "confidence": "95%",
  "attack_type": "Brute Force"
}
```

### Agent 2: Threat Intelligence Agent
**Purpose**: Enrich indicators of compromise (IOCs).

**Checks**
- IP reputation
- Domain reputation
- URL reputation
- Hash reputation

**Potential integrations**
- VirusTotal
- AbuseIPDB
- AlienVault OTX

### Agent 3: Investigation Agent
**Purpose**: Correlate alerts/logs into a coherent attack narrative.

**Correlates (example chain)**
- Failed Login
- Privilege Escalation
- Malware Download
- Data Exfiltration

**Output**
- Attack chain (ordered steps)
- Correlated entities (hosts/users/IPs)
- Timeline (key timestamps)

### Agent 4: Incident Report Agent
**Purpose**: Generate human-readable incident reports for different audiences.

**Generates**
- Executive Summary
- Technical Findings
- Indicators of Compromise
- Recommended Actions
- MITRE ATT&CK Techniques

## Database Design (Logical)

### Users
Table: `users`
- `id`
- `name`
- `email`
- `role`
- `password_hash`

### Alerts
Table: `alerts`
- `id`
- `timestamp`
- `source_ip`
- `destination_ip`
- `severity`
- `status`
- `description`

### Incidents
Table: `incidents`
- `id`
- `alert_id`
- `summary`
- `severity`
- `recommendation`

### Threat Intelligence
Table: `threat_intel`
- `id`
- `ioc_type`
- `ioc_value`
- `reputation_score`
- `source`

## Machine Learning Models

### Model 1: Alert Classification
**Purpose**: Classify alerts into:
- Benign
- Suspicious
- Critical

**Candidate algorithms**
- Random Forest
- XGBoost

### Model 2: Anomaly Detection
**Purpose**: Detect abnormal behavior such as:
- Abnormal login
- Unusual IP
- Impossible travel
- Privilege escalation patterns

**Candidate algorithm**
- Isolation Forest

### Model 3: Risk Prediction
**Purpose**: Predict likelihood of attack.

**Output classes**
- Low
- Medium
- High
- Critical

## LLM Integration
Supported LLM backends (configurable):
- Gemini
- OpenAI
- Llama

**Prompt example**
```text
You are a SOC analyst.

Analyze the following event log.

Identify:
1. Attack type
2. Severity
3. MITRE ATT&CK technique
4. Recommended remediation

Log:
{log_data}
```

## RAG System (Knowledge Base)
**Goal**: Create a cybersecurity knowledge base for grounded answers.

**Store (initial corpus)**
- MITRE ATT&CK
- OWASP Top 10
- NIST documents
- Incident response playbooks

**Vector database**
- ChromaDB

**Flow**
1. User query
2. Embedding
3. Vector search
4. Retrieve relevant documents
5. LLM generates answer grounded in retrieved context

## Frontend Pages (Phase 1)

### Dashboard
Shows:
- Active Alerts
- Active Incidents
- Threat Map
- Severity Chart

### Alert Center
Lists:
- Critical alerts
- Medium alerts
- Low alerts

### Threat Intelligence Page
Search:
- IP
- Domain
- Hash
- URL

### Incident Reports
Displays:
- Incident summary
- Recommendations
- Attack chain
- Timeline

## Resume Bullet
Built SentinelAI, an AI-powered SOC Analyst Assistant leveraging machine learning, LLMs, RAG, MITRE ATT&CK mapping, and threat intelligence enrichment to automate alert triage, incident investigation, and security reporting.
