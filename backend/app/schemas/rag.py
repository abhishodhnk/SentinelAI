from __future__ import annotations

from typing import Any

from pydantic import BaseModel, Field


class RAGDocumentIn(BaseModel):
    id: str | None = None
    text: str = Field(..., min_length=1)
    metadata: dict[str, Any] | None = None


class RAGIngestRequest(BaseModel):
    documents: list[RAGDocumentIn] = Field(default_factory=list)


class RAGIngestResponse(BaseModel):
    ingested: int
    ids: list[str]


class RAGQueryRequest(BaseModel):
    query: str = Field(..., min_length=1)
    top_k: int = Field(5, ge=1, le=50)


class RAGMatch(BaseModel):
    id: str
    text: str
    metadata: dict[str, Any] | None
    distance: float | None


class RAGQueryResponse(BaseModel):
    query: str
    matches: list[RAGMatch]
