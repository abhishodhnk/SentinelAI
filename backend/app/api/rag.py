from __future__ import annotations

from fastapi import APIRouter

from app.rag.store import ingest_documents, query_documents
from app.schemas.rag import (
    RAGIngestRequest,
    RAGIngestResponse,
    RAGMatch,
    RAGQueryRequest,
    RAGQueryResponse,
)

router = APIRouter(prefix="/rag", tags=["rag"])


@router.post("/ingest", response_model=RAGIngestResponse)
def ingest(payload: RAGIngestRequest) -> RAGIngestResponse:
    docs = [d.text for d in payload.documents]
    ids_in = [d.id for d in payload.documents]
    metadatas = [d.metadata for d in payload.documents]

    ids = ingest_documents(
        documents=docs,
        metadatas=metadatas if any(m is not None for m in metadatas) else None,
        ids=[i for i in ids_in] if all(i is not None for i in ids_in) else None,
    )

    return RAGIngestResponse(ingested=len(docs), ids=ids)


@router.post("/query", response_model=RAGQueryResponse)
def query(payload: RAGQueryRequest) -> RAGQueryResponse:
    raw = query_documents(payload.query, top_k=payload.top_k)

    matches: list[RAGMatch] = []
    ids = raw["ids"]
    docs = raw["documents"]
    metas = raw["metadatas"]
    dists = raw["distances"]

    for idx in range(len(ids)):
        matches.append(
            RAGMatch(
                id=ids[idx],
                text=docs[idx],
                metadata=metas[idx] if metas else None,
                distance=dists[idx] if dists else None,
            )
        )

    return RAGQueryResponse(query=payload.query, matches=matches)
